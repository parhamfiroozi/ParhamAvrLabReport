import './lab-masthead.css';

export default function LabMasthead({ lastChapter }) {
  return <header className="lab-masthead" dir="ltr">
    <a className="lab-brand" href="#start" aria-label="ParhamAvrLabReport · دربارهٔ نویسنده">
      <span className="lab-pressmark" aria-hidden="true"/>
      <span className="lab-brand-name" lang="en"><span>Parham</span><strong>AvrLabReport</strong></span>
    </a>
    <div className="lab-masthead-rail" aria-hidden="true"><i/><i/><i/></div>
    <a href="#series" className="lab-masthead-index">
      <span lang="en" aria-hidden="true">01–{lastChapter}</span>
      <strong dir="rtl">فهرست آزمایش‌ها</strong>
    </a>
  </header>;
}
