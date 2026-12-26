import fs from "fs";
import path from "path";
import { Readable } from "stream";
import { pipeline } from "stream/promises";
import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";
import { AUDIOBOOKS_DATA } from "../src/data/audiobooksData.js";

const VOICE_ID = "zzBTsLBFM6AOJtkr1e9b"; // Pawel Pro - Polish (narrative_story)
const MODEL_ID = "eleven_flash_v2_5";
const OUTPUT_FORMAT = "mp3_44100_64";
const outDir = path.resolve("public/audio");
const force = process.argv.includes("--force");

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  console.error("Brak ELEVENLABS_API_KEY. Uruchom: node --env-file=.env scripts/generate-audiobooks.mjs");
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
const client = new ElevenLabsClient({ apiKey });

async function getSub() {
  const r = await fetch("https://api.elevenlabs.io/v1/user/subscription", {
    headers: { "xi-api-key": apiKey },
  });
  if (!r.ok) throw new Error(`Subscription check HTTP ${r.status}`);
  const s = await r.json();
  return {
    tier: s.tier,
    used: s.character_count,
    limit: s.character_limit,
    remaining: s.character_limit - s.character_count,
  };
}

async function main() {
  const before = await getSub();
  const totalChars = AUDIOBOOKS_DATA.reduce((acc, a) => acc + a.script.length, 0);
  console.log(`ElevenLabs tier=${before.tier} | remaining=${before.remaining} | total_script_chars=${totalChars} | episodes=${AUDIOBOOKS_DATA.length}`);

  let generated = 0;
  let skipped = 0;

  for (let i = 0; i < AUDIOBOOKS_DATA.length; i++) {
    const ep = AUDIOBOOKS_DATA[i];
    const dst = path.join(outDir, ep.file);

    if (!force && fs.existsSync(dst) && fs.statSync(dst).size > 20000) {
      console.log(`[SKIP] ${ep.file} (exists, ${Math.round(fs.statSync(dst).size / 1024)} KB)`);
      skipped++;
      continue;
    }

    const audio = await client.textToSpeech.convert(VOICE_ID, {
      text: ep.script,
      modelId: MODEL_ID,
      languageCode: "pl",
      outputFormat: OUTPUT_FORMAT,
      applyTextNormalization: "on",
      voiceSettings: {
        stability: 0.58,
        similarityBoost: 0.78,
        speed: 0.98,
      },
    });

    const nodeStream = Readable.fromWeb(audio);
    await pipeline(nodeStream, fs.createWriteStream(dst));
    const kb = Math.round(fs.statSync(dst).size / 1024);
    generated++;
    console.log(`[OK ${i + 1}/${AUDIOBOOKS_DATA.length}] ${ep.file} | ${kb} KB | chars=${ep.script.length}`);
    await new Promise((r) => setTimeout(r, 900));
  }

  try {
    const end = await getSub();
    console.log(`\nPODSUMOWANIE: wygenerowano=${generated}, pominięto=${skipped}, pozostało_kredytów=${end.remaining} / ${end.limit}`);
  } catch {
    console.log(`\nPODSUMOWANIE: wygenerowano=${generated}, pominięto=${skipped}`);
  }
}

main().catch((err) => {
  console.error("ERR:", err?.statusCode || "", err?.message || err);
  process.exit(1);
});
