import { Link } from "react-router-dom";
import { MentorLink } from "../components";
import { mentors } from "../mentors";
import { marsProgramme } from "../research-content";
import "../detail-pages.css";

function BackgroundPage() {
  return (
    <div className="reading about">
      <h1>About me</h1>
      <p>
        I’m finishing a dual degree at IIT Kharagpur, a B.Tech. in Manufacturing Science and
        Engineering and an M.Tech. in Industrial and Systems Engineering. I graduate in May 2027.
      </p>
      <p>
        My two theses probably sound quite far apart. One is about how language models learn from
        wrong answers in maths. The other is about scheduling repairs. What I enjoy about both
        is getting to ask why an agent made a particular choice, then designing a small experiment
        to find out.
      </p>
      <p>
        In <Link to="/research/#halo">Halo</Link>, I fixed the stated confidence at 99% and
        tried putting the same answer in parentheses. I was surprised by how much more often
        the model chose to withhold it. That made me curious about how the grading rules
        might have shaped its decisions.
      </p>
      <h2>What I’m learning</h2>
      <p id="systems" tabIndex={-1}>
        I like building the training and evaluation code behind my experiments. Lately I’ve been
        profiling RL training runs and writing Triton kernels, checking where the time goes and
        whether the faster version still gives the same results.
      </p>
      <p>
        I’ve studied operations research, probability, statistics and linear algebra, and worked
        through material from Stanford’s CS229 and CS230. I also took{" "}
        <a href="https://sites.google.com/view/safegen2026">Safety Fundamentals of Generative AI</a>{" "}
        at IIT Kharagpur. My{" "}
        <a href="https://github.com/PritishSaha92/SafeGenAI_Assignments">course assignments</a>{" "}
        cover alignment, model merging and causal tracing.
      </p>
      <h2>Fellowships and programmes</h2>
      <ul>
        <li>
          I’m a <a href={marsProgramme.href}>{marsProgramme.label}</a> research fellow
          at the Cambridge AI Safety Hub, working with{" "}
          <MentorLink person={mentors.rosas} />.
        </li>
        <li>Founders Inc. Canopy selected me to work on latent reasoning, reinforcement learning and model architectures.</li>
        <li>I was one of 2,000 students invited to YC Startup School India from 25,000 applicants.</li>
      </ul>
      <h2>Tools I use</h2>
      <p>
        Most of my research code is in Python and PyTorch. For language models I use Transformers,
        TRL, LoRA and vLLM. I use C++, CUDA and Triton for GPU work, and run experiments with
        SLURM or Modal. I work on Linux with Git and Docker, and have also used SQL, PySpark,
        GraphFrames and LangGraph.
      </p>
      <section className="personal">
        <img src="/images/research/pritish-saha-informal.jpg" alt="Pritish by a river with a rafting paddle"
          width="1671" height="1507" loading="lazy" />
        <h2>Outside the lab</h2>
        <p>
          I’ve played football and water polo for Patel Hall, and I have a black belt in karate.
          I also enjoy solving problems on Codeforces and have volunteered with NSS.
        </p>
      </section>
    </div>
  );
}

export default BackgroundPage;
