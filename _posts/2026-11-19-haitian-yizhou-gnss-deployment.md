---
layout: post
title: A Four-Antenna GNSS Deployment at Haitian Yizhou
title_zh: 在杭州湾跨海大桥海天一洲部署四天线 GNSS 实验设备
date: 2026-11-11 10:00:00 +0800
description: A field deployment for dual-antenna and exploratory GNSS sea-surface-height retrieval at the Hangzhou Bay Bridge.
tags: [GNSS-IR, sea-level monitoring, field deployment]
categories: research-projects
thumbnail: /assets/img/blog/haitian-yizhou-antennas.webp
related_posts: false
_styles: |
  .blog-figure { width: min(88%, 560px); margin: 1.5rem auto; text-align: center; }
  .blog-figure img { width: auto; max-width: 100%; max-height: 460px; height: auto; object-fit: contain; }
---

<div data-lang-en markdown="1">

Related project: [Dual-Antenna GNSS-R Water-Level Retrieval]({{ '/projects/dual-antenna-gnss-r-water-level/' | relative_url }})

On November 11, 2026, my labmate Ruizhe Lü and I installed a four-antenna GNSS system at Haitian Yizhou on the Hangzhou Bay Bridge. The installation gives us a site to test GNSS-based sea-surface-height retrieval using several antenna configurations.

</div>

<div data-lang-zh markdown="1">

相关项目：[双天线GNSS-R水位反演]({{ '/projects/dual-antenna-gnss-r-water-level/' | relative_url }})

2026 年 11 月 11 日，我和师弟吕睿喆来到杭州湾跨海大桥的海天一洲，安装了一套四天线 GNSS 实验设备，用于开展海面高反演实验。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/haitian-yizhou-antennas.webp' | relative_url }}" alt="Annotated four-antenna array at Haitian Yizhou" loading="lazy">
  <figcaption class="caption"><span data-lang-en>The four-antenna array, with polarization and the cast-aluminum ground plane marked.</span><span data-lang-zh>四天线布设，图中标出了各天线的极化方式与铸铝底壳。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

## What we plan to check

The upper RHCP antenna with the aluminum ground plane provides a candidate reference for direct signals, while the lower LHCP antenna is intended to capture the reflected component more strongly. Comparing these channels with the other two RHCP antennas can help distinguish the effects of polarization, shielding, and mounting geometry. An initial check will be to compare signal strength and data continuity across the four channels before evaluating the sea-surface-height retrievals.

</div>

<div data-lang-zh markdown="1">

## 后续观测计划

带铝制底壳的上方右旋天线可作为直射信号参考，下方左旋天线则用于增强对水面反射分量的接收。将这对天线与另外两副右旋天线的观测作对比，可以进一步考察极化方式、底壳屏蔽和安装几何对信号的影响。后续会先检查四路观测的信号强度与数据连续性，再评估不同组合的海面高反演表现。

</div>

<div data-lang-en markdown="1">

Both upper antennas are right-hand circularly polarized (RHCP). One has a cast-aluminum ground plane intended to suppress reflected signals. We pair this antenna with the lower left-hand circularly polarized (LHCP) antenna for dual-antenna processing. The lower RHCP antenna and the remaining channels also let us explore other observation combinations.

</div>

<div data-lang-zh markdown="1">

上方两副均为右旋圆极化（RHCP）天线。其中一副加装铸铝底壳，用于抑制反射信号，并与下方的左旋圆极化（LHCP）天线配合开展双天线解算实验。下方另一副右旋天线及其余观测通道也将用于探索不同的观测组合。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/haitian-yizhou-enclosure.webp' | relative_url }}" alt="Interior of the GNSS equipment enclosure" loading="lazy">
  <figcaption class="caption"><span data-lang-en>Inside the equipment enclosure after installation.</span><span data-lang-zh>安装完成后的设备箱内部。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

Special thanks to **StarPak (星火北斗)** for providing custom equipment for this experiment. I also thank Ruizhe Lü for working alongside me on the deployment, and the site crew for helping assemble and install the mounting bracket.

</div>

<div data-lang-zh markdown="1">

特别感谢 **星火北斗公司（StarPak）** 为本次实验提供定制设备。也感谢师弟吕睿喆一起完成现场部署，以及工人师傅协助搭建和安装支架。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/haitian-yizhou-team.webp' | relative_url }}" alt="Two team members beside the installed system" loading="lazy">
  <figcaption class="caption"><span data-lang-en>With my labmate at the completed installation.</span><span data-lang-zh>与师弟在安装完成的设备旁合影。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

I’ll close with the view we had at the end of the day: sunset over Haitian Yizhou.

</div>

<div data-lang-zh markdown="1">

最后分享一张当天收工时拍下的海天一洲日落。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/haitian-yizhou-sunset.webp' | relative_url }}" alt="Sunset above the Hangzhou Bay Bridge seen from Haitian Yizhou" loading="lazy">
  <figcaption class="caption"><span data-lang-en>Sunset at Haitian Yizhou.</span><span data-lang-zh>海天一洲的日落。</span></figcaption>
</figure>
