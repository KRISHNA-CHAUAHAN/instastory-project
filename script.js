const stories = document.querySelectorAll('.story');
const progress = document.getElementById('box');

let index = 0;
let interval;

function showStory(i) {
  stories.forEach(story => story.classList.remove('active'));
  stories[i].classList.add('active');

  progress.style.width = '0%';

  let width = 0;

  clearInterval(interval);

  interval = setInterval(() => {
    width++;
    progress.style.width = width + '%';

    if (width >= 100) {
      clearInterval(interval);
      nextStory();
    }
  }, 40);
}

function nextStory() {
  index++;
  if (index >= stories.length) index = 0;
  showStory(index);
}

document.querySelector('.story-container').addEventListener('click', nextStory);

showStory(index);