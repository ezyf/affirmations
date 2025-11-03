const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

const phrases = [
  "simula nung dumating ka, parang hindi ko na yata kayang mag-isa.",
  "gusto kitang kasama sa lahat.",
  "hindi ko maiwasang dumepende sa'yo,",
  "dahil sa'yo ko lang naramdaman na pwede ako mag pahinga.",
  "kapag nandyan ka, alam kong pwede ako maging mahina.",
  "ikaw ang aking nag-iisang tiyak sa isang libong duda.",
  "...",
  "knowing you more could never make me love you less.",
  "i love you for every moment you didn't know how to be loved.",
  "for every version of you that kept going.",
  "i love the way you laughed loud, cried quietly, healed slowly, and kept showing up.",
  "and i'll keep loving you in the becoming, through the messy middles, the soft beginnings,",
  "and the days that feel like endings.",
  "i hope you know that i will always choose you.",
  "thank you.",
  "thank you for caring, for letting me talk.",
  "thank you for everything.",
  "...",
  "you matter.",
  "you are important.",
  "you are loved.",
  "your presence makes a difference whether you see it or not.",
  "you are worth.",
  "you are worth finding, knowing, and worth loving.",
  "thank you for existing.",
  "i hope you never forget to appreciate yourself.",
  "i know surviving each day can feel heavy,",
  "but please be gentle and don't be harsh to yourself.",
  "learn to rest, and don't let small things pressure you.",
  "you're doing a great job even how tiring and draining everyday is.",
  "whether we're together or not, i will always be here supporting you and cheering you on from the sidelines.",
  "i am proud of you. always.",
  "...",
  "i",
  "genuinely",
  "love",
  "you",
  "i genuinely love you.",
  

];

const textDiv = document.getElementById("text");
let index = 0;

function typeSentence(sentence, i = 0) {
  if (i < sentence.length) {
    textDiv.innerHTML += sentence.charAt(i);
    setTimeout(() => typeSentence(sentence, i + 1), 40);
  }
}

function showNextPhrase() {
  textDiv.innerHTML = "";
  typeSentence(phrases[index]);
  index = (index + 1) % phrases.length;
}

// Initial typing
showNextPhrase();

// Change phrase on click
document.body.addEventListener("click", showNextPhrase);

// -----------------------
// Background audio handling
// -----------------------
const bgAudio = document.getElementById('bg-audio');
const audioControl = document.getElementById('audio-control');
let audioPlaying = false;

function updateAudioButton() {
  if (!audioControl) return;
  audioControl.textContent = audioPlaying ? '🔊' : '🔈';
  audioControl.classList.toggle('playing', audioPlaying);
  audioControl.classList.add('visible');
}

// Try to autoplay on load. If blocked, wait for a user gesture (click) to start.
function tryPlayAudio() {
  if (!bgAudio) return;
  bgAudio.volume = 0.5;
  const playPromise = bgAudio.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      audioPlaying = true;
      updateAudioButton();
    }).catch(() => {
      // Autoplay prevented by browser. Listen for first user gesture to resume.
      audioPlaying = false;
      updateAudioButton();
      const resume = () => {
        bgAudio.play().then(() => {
          audioPlaying = true;
          updateAudioButton();
        }).catch(() => {
          // still blocked or error
        });
        document.body.removeEventListener('click', resume);
      };
      document.body.addEventListener('click', resume, { once: true });
    });
  }
}

if (audioControl) {
  audioControl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!bgAudio) return;
    if (audioPlaying) {
      bgAudio.pause();
      audioPlaying = false;
    } else {
      bgAudio.play().then(() => {
        audioPlaying = true;
      }).catch(() => {
        // If play is blocked, ensure control stays visible and wait for gesture
      });
    }
    updateAudioButton();
  });
}

// Run after a short delay so page elements can initialize
window.addEventListener('load', () => {
  tryPlayAudio();
});
