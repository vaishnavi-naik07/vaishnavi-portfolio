import { useEffect, useRef, useState } from "react";

interface OutputLine {
  text: string;
  variant?: "normal" | "project-title" | "project-desc" | "link";
  href?: string;
  external?: boolean;
}

interface CommandDef {
  command: string;
  output: OutputLine[];
}

const COMMANDS: CommandDef[] = [
  {
    command: "whoami",
    output: [
      { text: "Vaishnavi Sunil Naik" },
      { text: "Third Year Information Technology Student" },
      { text: "Full Stack Developer | Java | Python | AI/ML Explorer" },
    ],
  },
  {
    command: "skills --list",
    output: [
      { text: "Java" },
      { text: "Python" },
      { text: "JavaScript" },
      { text: "React.js" },
      { text: "Node.js" },
      { text: "Express.js" },
      { text: "MongoDB" },
      { text: "SQL" },
      { text: "Data Structures & Algorithms" },
    ],
  },
  {
    command: "projects --featured",
    output: [
      { text: "[01] UpSkillR – Learning Management System", variant: "project-title" },
      {
        text: "Full-stack LMS enabling learners to explore courses, enroll, attend video lessons and complete assessments, while instructors and admins manage courses and platform activities.",
        variant: "project-desc",
      },
      { text: "[02] VidyaSetu", variant: "project-title" },
      {
        text: "Scholarship recommendation platform matching students to eligible scholarships using Python-based matching logic and a React.js interface.",
        variant: "project-desc",
      },
      { text: "[03] RizzChat – Real-Time Chat Application", variant: "project-title" },
      {
        text: "Real-time MERN chat application where authenticated users exchange text messages and images instantly over Socket.IO WebSockets.",
        variant: "project-desc",
      },
      { text: "[04] VBS – Virtual Banking System", variant: "project-title" },
      {
        text: "Java banking application for opening accounts and performing deposits, withdrawals, and transfers with MySQL via JDBC.",
        variant: "project-desc",
      },
    ],
  },
  {
    command: "education --current",
    output: [
      { text: "Bachelor of Engineering - Information Technology" },
      { text: "Datta Meghe College of Engineering" },
    ],
  },
  {
    command: "contact --info",
    output: [
      {
        text: "Email: stdmx125vaishnavin@gmail.com",
        variant: "link",
        href: "mailto:stdmx125vaishnavin@gmail.com",
      },
      {
        text: "GitHub: https://github.com/vaishnavi-naik07",
        variant: "link",
        href: "https://github.com/vaishnavi-naik07",
        external: true,
      },
      {
        text: "LinkedIn: https://www.linkedin.com/in/vaishnavi-naik23/",
        variant: "link",
        href: "https://www.linkedin.com/in/vaishnavi-naik23/",
        external: true,
      },
    ],
  },
];

export function Terminal() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [typedCmd, setTypedCmd] = useState(COMMANDS[0].command);
  const [visibleLines, setVisibleLines] = useState<OutputLine[]>(COMMANDS[0].output);
  const [status, setStatus] = useState<"idle" | "typing" | "running" | "done">("done");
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
              {visibleLines.map((line, i) => {
                if (line.variant === "link" && line.href) {
                  return (
                    <div className="terminal-output-line" key={`${line.text}-${i}`}>
                      <a
                        className="terminal-link"
                        href={line.href}
                        target={line.external ? "_blank" : undefined}
                        rel={line.external ? "noreferrer" : undefined}
                      >
                        {line.text}
                      </a>
                    </div>
                  );
                }

                return (
                  <div
                    className={`terminal-output-line ${line.variant ?? ""}`}
                    key={`${line.text}-${i}`}
                  >
                    {line.text}
                  </div>
                );
              })}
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
