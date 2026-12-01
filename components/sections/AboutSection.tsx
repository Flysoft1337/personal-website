export default function AboutSection() {
  return (
    <section className="section section-about" aria-labelledby="about-title">
      <header className="section-header">
        <h2 className="section-heading" id="about-title">
          关于我
        </h2>
      </header>
      <p className="about-copy">
        我喜欢自己把一个应用从界面做到服务，再部署上线。功能跑通以后，我会继续调交互、补边界情况，让它用起来更顺手。
      </p>
    </section>
  );
}
