export default function AboutSection() {
  return (
    <section className="section section-about" aria-labelledby="about-title">
      <header className="section-header">
        <h2 className="section-heading" id="about-title">
          关于我
        </h2>
      </header>
      <div className="about-copy">
        <p>我是 Flysoft 平时大部分时间都在电脑前折腾各种东西</p>
        <p>
          说实话我不太擅长写关于我这种页面。真要列一堆标签或者履历 看着像在投简历 硬凑几段人生感悟 自己读起来又觉得别扭 大概就是个平时话不算多 但对用着不顺手的东西特别较真的人
        </p>
        <p>
          这里算是我在互联网上留的一块自留地 放点自己做出来的小东西 也放点最近在循环的歌 不忙的时候会顺手修修补补 没有固定的更新计划 全看兴致
        </p>
        <p>
          逛到这儿的话 可以去<a href="#home">首页</a>听首歌再走
        </p>
      </div>
    </section>
  );
}
