function switchRole(role) {
  document.getElementById('roleInput').value = role;
  const tabs = document.querySelectorAll('.role-tab');
  tabs.forEach(tab => {
    tab.classList.remove('active');
    if (tab.dataset.role === role) tab.classList.add('active');
  });
  const label = document.getElementById('usernameLabel');
  const input = document.getElementById('usernameInput');
  if (role === 'admin') {
    label.textContent = 'Username';
    input.placeholder = 'Masukkan username';
  } else {
    label.textContent = 'NIS';
    input.placeholder = 'Masukkan NIS';
  }
  input.value = '';
  input.focus();
}

document.querySelectorAll('.status-option').forEach(option => {
  option.addEventListener('click', function() {
    document.querySelectorAll('.status-option').forEach(o => o.classList.remove('selected'));
    this.classList.add('selected');
  });
});

document.querySelectorAll('input[name="status"]').forEach(radio => {
  radio.addEventListener('change', function() {
    document.querySelectorAll('.status-option').forEach(o => o.classList.remove('selected'));
    this.closest('.status-option').classList.add('selected');
  });
});
