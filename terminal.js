// Terminal Simulator for Unix Section

document.addEventListener('DOMContentLoaded', function() {
    const terminalContent = document.querySelector('.terminal-content');
    
    if (!terminalContent) return;
    
    // Terminal commands simulation
    const commands = [
        { command: 'ls -la', output: ['drwxr-xr-x 2 student student 4096 Jan 12 10:30 .', 
                                       'drwxr-xr-x 5 student student 4096 Jan 12 09:15 ..',
                                       '-rw-r--r-- 1 student student 1324 Jan 12 10:30 script.sh',
                                       '-rwxr-xr-x 1 student student  245 Jan 12 09:20 backup.sh',
                                       'drwxr-xr-x 2 student student 4096 Jan 12 08:45 project'] },
        { command: 'cat script.sh', output: ['#!/bin/bash', 
                                             '# Simple backup script',
                                             'echo "Starting backup..."',
                                             'tar -czf backup_$(date +%Y%m%d).tar.gz /home/student/docs',
                                             'echo "Backup completed!"'] },
        { command: './script.sh', output: ['Starting backup...', 
                                           'Backup completed!',
                                           'Created: backup_20240112.tar.gz'] },
        { command: 'ps aux | grep java', output: ['student  1234  0.5  2.1 245678 54321 ?        Ssl  10:30   0:05 /usr/bin/java -jar app.jar',
                                                  'student  5678  0.1  0.5  12345  6789 pts/0    S+   10:35   0:00 grep java'] }
    ];
    
    let commandIndex = 0;
    
    function typeWriter(text, element, callback) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, 50);
            } else if (callback) {
                setTimeout(callback, 500);
            }
        }
        
        type();
    }
    
    function simulateTerminal() {
        if (commandIndex >= commands.length) {
            // Reset after showing all commands
            commandIndex = 0;
            setTimeout(simulateTerminal, 3000);
            return;
        }
        
        const cmd = commands[commandIndex];
        const promptLine = document.createElement('p');
        const promptSpan = document.createElement('span');
        promptSpan.className = 'prompt';
        promptSpan.textContent = 'student@makaut:~$';
        
        promptLine.appendChild(promptSpan);
        promptLine.appendChild(document.createTextNode(' ' + cmd.command));
        
        terminalContent.appendChild(promptLine);
        
        // Scroll to bottom
        terminalContent.parentElement.scrollTop = terminalContent.parentElement.scrollHeight;
        
        // Add output after a delay
        setTimeout(() => {
            cmd.output.forEach(line => {
                const outputLine = document.createElement('p');
                outputLine.textContent = line;
                terminalContent.appendChild(outputLine);
            });
            
            // Add new prompt
            const newPrompt = document.createElement('p');
            const newPromptSpan = document.createElement('span');
            newPromptSpan.className = 'prompt';
            newPromptSpan.textContent = 'student@makaut:~$';
            
            const cursor = document.createElement('span');
            cursor.className = 'cursor';
            cursor.textContent = '█';
            
            newPrompt.appendChild(newPromptSpan);
            newPrompt.appendChild(document.createTextNode(' '));
            newPrompt.appendChild(cursor);
            
            terminalContent.appendChild(newPrompt);
            
            // Scroll to bottom
            terminalContent.parentElement.scrollTop = terminalContent.parentElement.scrollHeight;
            
            commandIndex++;
            
            // Schedule next command
            if (commandIndex < commands.length) {
                setTimeout(simulateTerminal, 2000);
            }
        }, 1000);
    }
    
    // Start simulation after a delay
    setTimeout(simulateTerminal, 1000);
    
    // Network topology animation
    const networkNodes = document.querySelectorAll('.node');
    
    function animateNetwork() {
        networkNodes.forEach((node, index) => {
            setTimeout(() => {
                node.style.transform = 'scale(1.1)';
                node.style.boxShadow = '0 0 20px rgba(0, 128, 128, 0.5)';
                
                setTimeout(() => {
                    node.style.transform = 'scale(1)';
                    node.style.boxShadow = 'var(--shadow)';
                }, 500);
            }, index * 300);
        });
        
        // Repeat animation
        setTimeout(animateNetwork, 5000);
    }
    
    // Start network animation
    setTimeout(animateNetwork, 2000);
    
    // OSI Layer progress animation
    const layerProgresses = document.querySelectorAll('.layer-progress');
    
    function animateOSILayers() {
        layerProgresses.forEach((layer, index) => {
            const targetWidth = layer.style.width;
            layer.style.width = '0%';
            
            setTimeout(() => {
                layer.style.width = targetWidth;
            }, index * 300);
        });
        
        // Repeat animation
        setTimeout(animateOSILayers, 10000);
    }
    
    // Start OSI animation
    setTimeout(animateOSILayers, 3000);
});