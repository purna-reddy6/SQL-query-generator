var EXAMPLES = [
  'Show me the top 10 customers by total spend, including their name, email, and order count',
  'Show monthly revenue totals for the past 12 months, with month name and total',
  'Find all users who have never placed an order',
  'Find users with duplicate email addresses and how many duplicates each has',
  'Calculate a 7-day rolling average of daily order totals'
];

var currentDialect = 'PostgreSQL';
var isLoading = false;

function setDialect(el, d) {
  document.querySelectorAll('.dialect-btn').forEach(function(b) { b.classList.remove('active'); });
  el.classList.add('active');
  currentDialect = d;
}

function fillExample(i) {
  document.getElementById('prompt').value = EXAMPLES[i] || '';
  document.getElementById('prompt').focus();
}

function setLoading(on) {
  isLoading = on;
  var btn = document.getElementById('generate-btn');
  var sp  = document.getElementById('spinner');
  var ic  = document.getElementById('runIcon');
  var lb  = document.getElementById('runLabel');
  btn.disabled = on;
  sp.style.display  = on ? 'block' : 'none';
  ic.style.display  = on ? 'none'  : 'inline';
  lb.textContent    = on ? 'Generating…' : 'Generate SQL';
}

function clearOutput() {
  document.getElementById('output').innerHTML = '<span class="output-placeholder">Thinking…</span>';
  document.getElementById('copy-btn').style.display = 'none';
  document.getElementById('explain-section').style.display = 'none';
  document.getElementById('error-msg').style.display = 'none';
}

function showResult(sql, explanation) {
  var out = document.getElementById('output');
  out.textContent = sql;
  document.getElementById('copy-btn').style.display = 'flex';
  if (explanation) {
    document.getElementById('explain-text').textContent = explanation;
    document.getElementById('explain-section').style.display = 'block';
  }
}

function showError(msg) {
  document.getElementById('output').innerHTML = '';
  var err = document.getElementById('error-msg');
  err.textContent = msg;
  err.style.display = 'block';
}

function copySQL() {
  var text = document.getElementById('output').textContent;
  navigator.clipboard.writeText(text).then(function() {
    var btn = document.getElementById('copy-btn');
    btn.innerHTML = '✓ Copied';
    setTimeout(function() { btn.innerHTML = 'Copy'; }, 2000);
  });
}

function handleGenerate() {
  if (isLoading) return;
  var prompt = document.getElementById('prompt').value.trim();
  var schema = document.getElementById('schema').value.trim();
  if (!prompt) { document.getElementById('prompt').focus(); return; }

  setLoading(true);
  clearOutput();

  generateSQL(prompt, schema, currentDialect)
    .then(function(result) {
      showResult(result.sql, result.explanation);
    })
    .catch(function(err) {
      showError(err.message || 'Something went wrong. Please try again.');
    })
    .finally(function() {
      setLoading(false);
    });
}

document.getElementById('prompt').addEventListener('keydown', function(e) {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleGenerate();
});
