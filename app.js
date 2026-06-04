
const ELEVENLABS_API_KEY =sk_72c38b0928b6ec6e27925ecde86078154153ed117d1850cc;
const VOICE_ID = 6AUOG2nbfr0yFEeI0784; 

// This function sends text to ElevenLabs and plays the audio response
async function speakLikeATeacher(textToSpeak) {
  try {
    const response = await fetch(https://elevenlabs.io{VOICE_ID}/stream, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "xi-api-key": ELEVENLABS_API_KEY
      },
      body: JSON.stringify({
        text: textToSpeak,
        model_id: "eleven_monolingual_v1", 
        voice_settings: {
          stability: 0.5,       
          similarity_boost: 0.75 
        }
      })
    });

    if (!response.ok) {
      throw new Error("ElevenLabs error: " + response.statusText);
    }

    // Process the audio stream and play it instantly on the phone/computer
    const audioBlob = await response.blob();
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.play();

  } catch (error) {
    console.error("Voice failed:", error);
  }
}
