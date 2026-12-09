---
layout: post
title: Deploying a GNSS Receiver at Xikeng Reservoir
title_zh: 在西坑水库水位站部署 GNSS 观测设备
date: 2026-10-13 10:00:00 +0800
description: A GNSS field deployment at a water-level station in the relatively stable conditions of Xikeng Reservoir.
tags: [GNSS-IR, water-level monitoring, field deployment]
categories: research-projects
thumbnail: /assets/img/blog/xikeng-reservoir-installation.webp
related_posts: false
_styles: |
  .blog-figure { width: min(88%, 560px); margin: 1.5rem auto; text-align: center; }
  .blog-figure img { width: auto; max-width: 100%; max-height: 460px; height: auto; object-fit: contain; }
---

<div data-lang-en markdown="1">

Related project: [Low-Cost GNSS-IR Water-Level Retrieval]({{ '/projects/low-cost-gnss-ir-water-level/' | relative_url }})

On October 13, 2026, we installed GNSS observation equipment at a water-level station on Xikeng Reservoir. The map below shows the station location, marked GG01.

</div>

<div data-lang-zh markdown="1">

相关项目：[低成本GNSS-IR水位反演]({{ '/projects/low-cost-gnss-ir-water-level/' | relative_url }})

2026 年 10 月 13 日，我们有机会在西坑水库的一处水位站安装 GNSS 观测设备。下图标出了水位站所在的位置，点位编号为 GG01。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/xikeng-reservoir-location.webp' | relative_url }}" alt="Satellite view showing station GG01 at Xikeng Reservoir" loading="lazy">
  <figcaption class="caption"><span data-lang-en>Station location at Xikeng Reservoir (GG01).</span><span data-lang-zh>西坑水库站点位置（GG01）。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

## What we plan to check

At a site where water level changes slowly, short-term scatter in retrieved height can be easier to spot. The next step is to check data continuity and identify satellite tracks whose reflection footprints fall on the reservoir. Where comparable water-level records are available, they can help distinguish small changes in reservoir level from variability in the GNSS retrievals.

</div>

<div data-lang-zh markdown="1">

## 后续观测计划

水位缓慢变化时，反演序列中的短时波动更容易观察。后续会先检查观测数据是否连续，再筛选反射区域落在库区水面的卫星弧段。如果能取得同期水位站记录，还可以对照分析，区分实际水位的小幅变化与 GNSS 反演波动。

</div>

<div data-lang-en markdown="1">

The antenna was mounted beside the water-level station overlooking the reservoir. Water levels here are relatively stable, which gives us a chance to see how GNSS observations behave when the water level varies little and to gain experience deploying the equipment in a reservoir environment.

</div>

<div data-lang-zh markdown="1">

天线安装在水位站旁，面向库区水面。这里的水位相对稳定，正好可以观察水位变化较小时的 GNSS 观测表现，也为我们积累了在水库环境中部署设备的经验。

</div>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/xikeng-reservoir-installation.webp' | relative_url }}" alt="Water-level station and inset of the mounted GNSS antenna" loading="lazy">
  <figcaption class="caption"><span data-lang-en>The installation site at the water-level station, with a close-up of the antenna.</span><span data-lang-zh>水位站的安装位置及天线特写。</span></figcaption>
</figure>

<figure class="blog-figure">
  <img class="img-fluid rounded" src="{{ '/assets/img/blog/xikeng-reservoir-receiver.webp' | relative_url }}" alt="GNSS receiver used at the reservoir station" loading="lazy">
  <figcaption class="caption"><span data-lang-en>The GNSS receiver installed at the station.</span><span data-lang-zh>本次部署使用的 GNSS 接收机。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

This deployment was carried out in collaboration with the Guangdong Provincial Institute of Surveying and Mapping. Many thanks to Weicong Chen, who was interning there at the time, for helping with the installation.

</div>

<div data-lang-zh markdown="1">

本次部署与广东省测绘院合作。特别感谢当时正在该院实习的陈维聪同学协助完成设备安装。

</div>
