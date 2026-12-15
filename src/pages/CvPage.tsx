import "../detail-pages.css";

function CvPage() {
  return (
    <>
      <h1>Curriculum vitae</h1>
      <p>
        I graduate from IIT Kharagpur in May 2027 and am looking for full-time roles in
        machine learning research and engineering.
      </p>
      <div className="related">
        <a href="/data/Pritish_CV.pdf" target="_blank" rel="noreferrer">Open PDF in a new tab</a>
        <a href="/data/Pritish_CV.pdf" download="Pritish_Saha_CV.pdf">Download CV</a>
      </div>
      <iframe className="cv-frame" src="/data/Pritish_CV.pdf" title="Pritish Saha’s CV" />
    </>
  );
}

export default CvPage;
