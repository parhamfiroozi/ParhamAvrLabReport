import './lab-cover.css';

export default function LabCover({ firstChapter }) {
  return <section className="lab-cover" id="start" aria-labelledby="lab-author" data-scene="lab-cover" data-pinned="">
    <div className="lab-cover-layout wrap">
      <div className="lab-cover-profile" lang="en" dir="ltr">
        <p className="mono">PREPARED BY</p>
        <h1 id="lab-author">Parham Firoozi D.</h1>
        <dl>
          <div style={{'--profile-order':0}}><dt>Current studies</dt><dd><strong>Computer Engineering</strong><span>Islamic Azad University, Shiraz Branch</span></dd></div>
          <div style={{'--profile-order':1}}><dt>Previous studies</dt><dd><strong>Electrical Engineering</strong><span>Shiraz University</span></dd></div>
          <div style={{'--profile-order':2}}><dt>Student ID</dt><dd className="lab-cover-id">402718813</dd></div>
        </dl>
      </div>
      <div className="lab-cover-title">
        <p className="mono" lang="en" dir="ltr">ParhamAvrLabReport</p>
        <h2>آزمایشگاه<br/>ریزپردازنده</h2>
        <p className="lab-cover-subtitle">گزارش‌های تعاملی آزمایشگاه <bdi>ATmega8535</bdi></p>
        <div className="lab-cover-actions"><a href={firstChapter}>آغاز آزمایش‌ها</a><a href="#series">فهرست آزمایش‌ها</a></div>
      </div>
    </div>
  </section>;
}
