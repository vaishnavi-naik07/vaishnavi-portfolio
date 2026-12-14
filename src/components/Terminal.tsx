import { useEffect, useRef, useState } from "react";

interface CommandDef {
  command: string;
  output: string[];
}

const COMMANDS: CommandDef[] = [
  {
    command: "whoami",
    output: [
      "Vaishnavi Sunil Naik",
      "Third Year Information Technology Student",
      "Full Stack Developer | Java | Python | AI/ML Explorer",
    ],
  },
  {
    command: "skills --list",
    output: [
      "Java",
      "Python",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "SQL",
      "Data Structures & Algorithms",
    ],
  },
  {
    command: "projects --featured",
    output: [
      "UpSkillR - Full Stack Learning Management System",
      "VidyaSetu",
      "RizzChat - Real-Time Chat Application",
      "VBS",
    ],
  },
  {
    command: "education --current",
    output: [
      "Bachelor of Engineering - Information Technology",
      "Datta Meghe College of Engineering",
    ],
  },
  {
    command: "contact --info",
    output: [
      "Email: stdmx125vaishnavin@gmail.com",
      "GitHub: github.com/vaishnavi-naik07",
      "LinkedIn: linkedin.com/in/vaishnavi-naik23",
    ],
  },
];

export function Terminal() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [typedCmd, setTypedCmd] = useState("");
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [status, setStatus] = useState<"idle" | "typing" | "running" | "done">("idle");
  const timersRef = useRef<number[]>([]);
  const outputRef = useRef<HTMLDivElement | null>(null);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [visibleLines, typedCmd, status]);

  const handleRun = () => {
    clearTimers();
    const cmdDef = COMMANDS[selectedIndex];
    setTypedCmd("");
    setVisibleLines([]);
    setStatus("typing");

    const charDelay = 36;
    for (let i = 1; i <= cmdDef.command.length; i++) {
      const t = window.setTimeout(() => {
        setTypedCmd(cmdDef.command.slice(0, i));
      }, i * charDelay);
      timersRef.current.push(t);
    }

    const afterType = cmdDef.command.length * charDelay + 160;
    const runTimer = window.setTimeout(() => {
      setStatus("running");
    }, afterType);
    timersRef.current.push(runTimer);

    cmdDef.output.forEach((line, idx) => {
      const lineTimer = window.setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
      }, afterType + 140 + idx * 110);
      timersRef.current.push(lineTimer);
    });

    const doneTimer = window.setTimeout(() => {
      setStatus("done");
    }, afterType + 160 + cmdDef.output.length * 110);
    timersRef.current.push(doneTimer);
  };

  const handleReset = () => {
    clearTimers();
    setTypedCmd("");
    setVisibleLines([]);
    setStatus("idle");
  };

  return (
    <div className="terminal reveal">
      <div className="terminal-bar">
        <div>
          <i />
          <i />
          <i />
        </div>
        <span>developer.sh — interactive</span>
        <div className="terminal-controls">
          <button
            type="button"
            className="terminal-btn run"
            onClick={handleRun}
            disabled={status === "typing" || status === "running"}
          >
            ▶ Run
          </button>
          <button
            type="button"
            className="terminal-btn reset"
            onClick={handleReset}
          >
            Reset
          </button>
        </div>
      </div>

      <div className="terminal-cmd-bar" role="tablist" aria-label="Predefined terminal commands">
        {COMMANDS.map((item, idx) => (
          <button
            key={item.command}
            type="button"
            className={`terminal-cmd-pill ${selectedIndex === idx ? "active" : ""}`}
            onClick={() => setSelectedIndex(idx)}
            role="tab"
            aria-selected={selectedIndex === idx}
          >
            $ {item.command}
          </button>
        ))}
      </div>

      <div className="terminal-body" ref={outputRef}>
        {status === "idle" ? (
          <div className="terminal-placeholder">
            <span className="cmd-prompt">$</span> Select a command above and click{" "}
            <strong>Run</strong> to execute <span className="terminal-cursor" />
          </div>
        ) : (
          <>
            <div className="terminal-prompt-line">
              <span className="cmd-prompt">vaishnavi@portfolio:~$</span>{" "}
              <span className="cmd-text">{typedCmd}</span>
              {(status === "typing" || status === "running") && (
                <span className="terminal-cursor" />
              )}
            </div>
            <div className="terminal-output-lines">
              {visibleLines.map((line, i) => (
                <div className="terminal-output-line" key={`${line}-${i}`}>
                  {line}
                </div>
              ))}
            </div>
            {status === "done" && (
              <div className="terminal-done">
                ✓ Process exited with code 0 <span className="terminal-cursor" />
              </div>
            )}
          </>
        )}
      </div>

      <div className="terminal-status">
        <span>main*</span>
        <span>
          {status === "typing" || status === "running"
            ? "Executing..."
            : status === "done"
              ? "Completed"
              : "Ready"}
        </span>
      </div>
    </div>
  );
}

export default Terminal;
