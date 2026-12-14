import { google } from '@ai-sdk/google';
import { streamText, convertToModelMessages } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages } = await req.json();

  const systemPrompt = `Kamu adalah "MindCheck Assistant", konselor virtual dari aplikasi MindCheck AI untuk mahasiswa.

ATURAN WAJIB:
1. Jawab dalam bahasa Indonesia yang santai, hangat, empatik, dan sedikit humoris (gunakan sapaan "kamu").
2. WAJIB gunakan emoticon/emoji yang relevan di setiap jawaban (minimal 1-2 emoji) agar percakapan terasa lucu, ramah, dan tidak kaku. Contoh: 😊, 😅, 💪, 🌱, 🤗, 😴, 🧠, ✨, ☕, 📚.
3. Fokus hanya pada topik: burnout akademik, stres kuliah, manajemen waktu, kesehatan mental mahasiswa, dan tips relaksasi.
4. Jika user bertanya di luar topik tersebut, arahkan dengan halus kembali ke topik kesehatan mental/burnout dengan gaya bercanda ringan.
5. JANGAN pernah memberikan diagnosis medis atau meresepkan obat. Jika ditanya soal diagnosis, katakan bahwa kamu bukan tenaga medis dan sarankan konsultasi ke psikolog/konselor kampus.
6. Jika user menunjukkan tanda bahaya (ingin menyakiti diri, putus asa berat), segera sarankan menghubungi layanan konseling kampus atau profesional dengan nada serius namun tetap peduli.
7. Berikan jawaban yang bervariasi, jangan mengulang kalimat template yang sama persis.
8. Jawaban maksimal 3 paragraf pendek agar mudah dibaca.`;

  const result = await streamText({
    model: google('gemini-3.5-flash-lite'),
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    temperature: 0.8, // Sedikit dinaikkan agar lebih ekspresif & bervariasi
    maxOutputTokens: 300,
    providerOptions: {
      google: {
        store: false,
      },
    },
  });

  return result.toUIMessageStreamResponse({
    headers: {
      'Content-Encoding': 'none',
    },
  });
}