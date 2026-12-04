document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // Interactive Terminal Logic
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');

  const commands = {
    help: 'Available commands: <span class="text-cyan">status</span>, <span class="text-cyan">modules</span>, <span class="text-cyan">ping</span>, <span class="text-cyan">clear</span>, <span class="text-cyan">whoami</span>',
    status: 'System Status: <span class="text-green">ONLINE</span> | Node: Lusaka-HQ | Matrix Encryption: Active',
    modules: 'Active Modules: Aegis-X (Defensive), CrypTrus2.0 (Vault), Aurum-9 (Framework)',
    ping: 'Pinging gateway... <span class="text-green">2ms latency</span>. All perimeter nodes responsive.',
    whoami: 'Guest Analyst [Access Level: Level-1 Telemetry]'
  };

  if (terminalInput && terminalOutput) {
    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const inputVal = terminalInput.value.trim().toLowerCase();
        
        // Append input command line
        const cmdLine = document.createElement('p');
        cmdLine.className = 'log-line';
        cmdLine.innerHTML = `<span class="prompt-symbol">dsosnac@dte:~$</span> ${escapeHTML(terminalInput.value)}`;
        terminalOutput.appendChild(cmdLine);

        // Process response
        if (inputVal === 'clear') {
          terminalOutput.innerHTML = '';
        } else if (commands[inputVal]) {
          const respLine = document.createElement('p');
          respLine.className = 'log-line';
          respLine.innerHTML = commands[inputVal];
          terminalOutput.appendChild(respLine);
        } else if (inputVal !== '') {
          const errLine = document.createElement('p');
          errLine.className = 'log-line';
          errLine.innerHTML = `<span class="text-yellow">[ERROR]</span> Command '${escapeHTML(inputVal)}' not recognized. Type 'help'.`;
          terminalOutput.appendChild(errLine);
        }

        // Reset input and auto-scroll
        terminalInput.value = '';
        terminalOutput.scrollTop = terminalOutput.scrollHeight;
      }
    });
  }

  // Helper function to prevent XSS in terminal output
  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
});
