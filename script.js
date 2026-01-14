let quizData = [];
    let current = 0;
    let marks = 0;

    function showCreateQuiz() {
      document.getElementById('home').classList.add('hidden');
      document.getElementById('createQuiz').classList.remove('hidden');
    }

    function goHome() {
      document.getElementById('createQuiz').classList.add('hidden');
      document.getElementById('quiz').classList.add('hidden');
      document.getElementById('result').classList.add('hidden');
      document.getElementById('home').classList.remove('hidden');
      current = 0;
      marks = 0;
    }

    function addQuestion() {
      let q = document.getElementById('question').value;
      let options = [
        document.getElementById('opt1').value,
        document.getElementById('opt2').value,
        document.getElementById('opt3').value,
        document.getElementById('opt4').value
      ];
      let ans = document.getElementById('correct').value - 1;

      quizData.push({ q, options, ans });
      alert('Question Added');
      document.querySelectorAll('input').forEach(i => i.value = '');
    }

    function startQuiz() {
      if (quizData.length === 0) {
        alert('No quiz available. Create one first!');
        return;
      }
      document.getElementById('home').classList.add('hidden');
      document.getElementById('quiz').classList.remove('hidden');
      loadQuestion();
    }

    function loadQuestion() {
      let q = quizData[current];
      document.getElementById('qText').innerText = q.q;
      let optionsDiv = document.getElementById('options');
      optionsDiv.innerHTML = '';

      q.options.forEach((opt, index) => {
        let div = document.createElement('div');
        div.className = 'option';
        div.innerHTML = `<input type='radio' name='option' value='${index}'> ${opt}`;
        optionsDiv.appendChild(div);
      });
    }

    function nextQuestion() {
      let selected = document.querySelector("input[name='option']:checked");
      if (!selected) {
        alert('Select an option');
        return;
      }
      if (selected.value == quizData[current].ans) {
        marks++;
      }
      current++;
      if (current < quizData.length) {
        loadQuestion();
      } else {
        showResult();
      }
    }

    function showResult() {
      document.getElementById('quiz').classList.add('hidden');
      document.getElementById('result').classList.remove('hidden');
      document.getElementById('score').innerText = `${marks} / ${quizData.length}`;
    }