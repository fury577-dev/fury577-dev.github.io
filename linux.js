// ===============================
// Terminal element references
// ===============================
const terminalText = document.getElementById("terminalText");
const input = document.getElementById("commandInput");
const terminalContent = document.getElementById("terminalContent");
const fakeCursor = document.getElementById("fakeCursor");

let currentCommand = "";

// ===============================
// Fade-in activation
// ===============================
window.addEventListener("load", () => {
    document.querySelectorAll(".fade").forEach(el => {
        el.classList.add("visible");
    });
});

// ===============================
// Focus terminal on click
// ===============================
document.querySelector(".terminal").addEventListener("click", () => {
    input.focus();
});

// ===============================
// Intro typing animation
// ===============================
const intro = `
sudo pacman -S freedom

[✔] installing choice
[✔] installing responsibility
[✔] installing understanding

System ready.
`;

let i = 0;
const speed = 35;

function typeIntro() {
    if (i < intro.length) {
        terminalText.textContent += intro.charAt(i);
        i++;
        setTimeout(typeIntro, speed);
    } else {
        input.focus();
    }
}

typeIntro();
const files = {
    "meaning.md": `
# meaning.md

Meaning is not discovered.
It is written,
line by line,
through choice.
`,

    "freedom.txt": `
Freedom is not absence of rules.
It is choosing which rules
you are willing to follow.
`,

    "choice.sh": `
#!/bin/bash

while true; do
  choose
done
`
};


// ===============================
// Fake commands
// ===============================
const commands = {
    help: `
Available commands:
help
whoami
ls
uname
philosophy
clear
exit
`,

    whoami: `
azeem
a seeker of freedom
`,

    ls: `
freedom.txt
meaning.md
choice.sh
`,

    uname: `
Linux night-sky 6.∞ freedom GNU/Linux
`,

    philosophy: `
Freedom is when
the machine listens to you.
`,

    exit: `
You cannot exit freedom.
`
};

// ===============================
// Handle typing (fake cursor)
// ===============================
input.addEventListener("input", () => {
    currentCommand = input.value;
    fakeCursor.textContent = currentCommand;
});

// ===============================
// Handle Enter key
// ===============================
input.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        const cmd = currentCommand.trim();

        // Reset input
        input.value = "";
        currentCommand = "";
        fakeCursor.textContent = "";

        // Print command
        terminalText.textContent += `\n\nazeem@night-sky:~$ ${cmd}\n`;

       // Split command and arguments
const parts = cmd.split(" ");
const baseCmd = parts[0];
const arg = parts[1];

// Process command
if (baseCmd === "clear") {
    terminalText.textContent = "";
}
else if (baseCmd === "cat") {
    if (files[arg]) {
        terminalText.textContent += files[arg];
    } else {
        terminalText.textContent += `cat: ${arg}: No such file`;
    }
}
else if (commands[baseCmd]) {
    terminalText.textContent += commands[baseCmd];
}
else {
    terminalText.textContent += `command not found: ${cmd}`;
}

    }
});

