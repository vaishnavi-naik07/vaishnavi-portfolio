export function Terminal() {
  return (
    <div className="terminal reveal">
      <div className="terminal-bar">
        <div>
          <i />
          <i />
          <i />
        </div>
        <span>developer.js — portfolio</span>
        <small>⌘ K</small>
      </div>
      <div className="terminal-tabs">
        <span>JS</span> developer.js <i>×</i>
      </div>
      <pre>
        <span className="line">1</span> <b>const</b> developer = {"{"}
        <br />
        <span className="line">2</span>   <em>name</em>: <q>Vaishnavi Naik</q>,
        <br />
        <span className="line">3</span>   <em>role</em>: <q>Third Year Information and Technology Student</q>,
        <br />
        <span className="line">4</span>   <em>location</em>: <q>India</q>,
        <br />
        <span className="line">5</span>   <em>specialties</em>: [<br />
        <span className="line">6</span>     <q>React &amp; Express.js</q>,
        <br />
        <span className="line">7</span>     <q>Scalable Web Architecture</q>,
        <br />
        <span className="line">8</span>     <q>Python (Development, Machine/Deep Learning)</q>,
        <br />
        <span className="line">9</span>     <q>Data Structures &amp; Algorithms</q>
        <br />
        <span className="line">10</span>  ],
        <br />
        <span className="line">11</span>  <em>passions</em>: [<br />
        <span className="line">12</span>    <q>Clean, Maintainable Code</q>,
        <br />
        <span className="line">13</span>    <q>Crafting Seamless UX</q>,
        <br />
        <span className="line">14</span>    <q>Solving Real-World Problems</q>
        <br />
        <span className="line">15</span>  ],
        <br />
        <span className="line">16</span>  <em>currentlyLearning</em>: <q>Machine Learning</q>,
        <br />
        <span className="line">17</span>  <em>funFact</em>: <q>I treat console.log like my personal therapist</q>,
        <br />
        <span className="line">18</span>  <em>motto</em>: <q>Build with purpose, scale with passion.</q>
        <br />
        <span className="line">19</span> {"}"};
      </pre>
      <div className="terminal-status">
        <span>main*</span>
        <span>Ln 19, Col 3&nbsp;&nbsp; UTF-8&nbsp;&nbsp; JavaScript</span>
      </div>
    </div>
  );
}

export default Terminal;
