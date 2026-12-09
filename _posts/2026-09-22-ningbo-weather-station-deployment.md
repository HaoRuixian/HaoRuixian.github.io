---
layout: post
title: Installing a Weather Station at Beidu, Ningbo
title_zh: 宁波北渡水位站气象设备安装记录
date: 2026-09-22
description: A field note on installing rooftop meteorological instruments at Beidu Water Level Station in Ningbo and their potential use in GNSS-PWV research.
tags: [GNSS-PWV, meteorology, field deployment]
categories: research-projects
thumbnail: /assets/img/blog/ningbo-beidu-weather-rooftop.webp
related_posts: false
---

<div data-lang-en markdown="1">

On September 22, 2026, we installed a set of meteorological instruments on the roof of Beidu Water Level Station in Ningbo. The new equipment records air temperature, relative humidity, atmospheric pressure, wind speed, wind direction, and rainfall. These measurements complement the water-level and GNSS observations at the site.

</div>

<div data-lang-zh markdown="1">

2026 年 9 月 22 日，我们在宁波北渡水位站楼顶安装了一套气象观测设备。新设备可记录气温、相对湿度、气压、风速、风向和降雨量，为站点已有的水位和 GNSS 观测补充了现场气象数据。

</div>

<figure class="mx-auto my-4 text-center" style="max-width: 540px">
  <a href="{{ '/assets/img/blog/ningbo-beidu-weather-station.webp' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-beidu-weather-station.webp' | relative_url }}" alt="Beidu Water Level Station with meteorological instruments on its roof" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>Beidu Water Level Station and the rooftop instruments.</span><span data-lang-zh>北渡水位站站房与楼顶气象设备。</span></figcaption>
</figure>

<figure class="mx-auto my-4 text-center" style="max-width: 540px">
  <a href="{{ '/assets/img/blog/ningbo-beidu-weather-rooftop.webp' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-beidu-weather-rooftop.webp' | relative_url }}" alt="Rooftop weather instruments beside a GNSS antenna and solar panels" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>The weather instruments and a GNSS antenna on the same roof.</span><span data-lang-zh>楼顶气象设备与同站布设的 GNSS 天线。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

## A starting point for GNSS-PWV research

One direction we would like to explore is estimating precipitable water vapour from GNSS observations (GNSS-PWV). Unlike relative humidity measured near the surface, PWV describes the total water vapour in the air column above the station. The on-site pressure measurements could help [separate the hydrostatic contribution from the GNSS signal delay](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc%3AC00962) when estimating PWV. We could then compare the resulting estimates with rainfall records to study how atmospheric moisture changes before and during local rain events.

</div>

<div data-lang-zh markdown="1">

## 为 GNSS-PWV 研究补充现场观测

接下来，我们希望探索如何利用 GNSS 观测反演大气可降水量（GNSS-PWV）。相对湿度反映的是站点附近的空气湿润程度，PWV 则描述站点上方整层大气所含的水汽总量。现场气压可用于[估算 GNSS 信号延迟中的静力分量](https://www.ncei.noaa.gov/access/metadata/landing-page/bin/iso?id=gov.noaa.ncdc%3AC00962)，为后续 PWV 反演提供输入。未来可将反演得到的 PWV 与现场雨量记录对照，研究本地降雨前及降雨期间的水汽变化。

</div>

<figure class="mx-auto my-4 text-center" style="max-width: 540px">
  <a href="{{ '/assets/img/blog/ningbo-beidu-weather-installation.webp' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-beidu-weather-installation.webp' | relative_url }}" alt="Close-up of the weather sensor mounting arm during installation" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>A close-up of the instrument mount during installation.</span><span data-lang-zh>安装过程中的传感器支架与设备近景。</span></figcaption>
</figure>

<figure class="mx-auto my-4 text-center" style="max-width: 540px">
  <a href="{{ '/assets/img/blog/ningbo-beidu-weather-wind.webp' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-beidu-weather-wind.webp' | relative_url }}" alt="Wind vane and cup anemometer overlooking the river at Beidu" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>The wind vane and cup anemometer overlooking the river.</span><span data-lang-zh>面向河道的风向标与风杯式风速仪。</span></figcaption>
</figure>

<div data-lang-en markdown="1">

Many thanks to Ningbo Hongtai Water Conservancy (宁波宏泰水利公司) for their generous support in making this installation possible.

</div>

<div data-lang-zh markdown="1">

衷心感谢**宁波宏泰水利公司**对本次现场安装的大力支持。

</div>
