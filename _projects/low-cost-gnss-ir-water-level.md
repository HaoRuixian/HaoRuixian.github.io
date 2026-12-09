---
layout: page
title: Low-Cost GNSS-IR Water-Level Retrieval
title_zh: 低成本GNSS-IR水位反演
description: Low-cost GNSS receivers, reflected-signal processing, and field validation for water-level retrieval.
description_zh: 利用低成本 GNSS 接收机开展水位反演，并在沿海与水库站点验证。
permalink: /projects/low-cost-gnss-ir-water-level/
img: assets/img/blog/0617-final-gnss-ir-deployment.png
importance: 1
category: field-experiments
---

<div class="research-project">

<div data-lang-en markdown="1">

This project uses interference between direct and water-reflected GNSS signals recorded by low-cost receivers. Oscillations in signal-to-noise ratio (SNR) yield reflector-height estimates, which can be converted to water levels after accounting for antenna height and the vertical reference.

</div>
<div data-lang-zh markdown="1">

本项目利用低成本 GNSS 接收机记录卫星直射信号与水面反射信号之间的干涉。通过分析信噪比（SNR）振荡估计反射高度，再结合天线高度和高程基准换算为水位。

</div>

<h2 id="deployments"><span data-lang-en>Field deployments</span><span data-lang-zh>实验部署</span></h2>

<div data-lang-en markdown="1">

- [Ningbo Hydrological Station]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %}) — Coastal deployment and low-tide monitoring
- [Xikeng Reservoir (GG01)]({% post_url 2026-10-13-xikeng-reservoir-gnss-deployment %}) — Reservoir deployment for relatively stable water levels

</div>
<div data-lang-zh markdown="1">

- [宁波水文站]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %})：近岸设备部署与低潮位监测
- [西坑水库（GG01）]({% post_url 2026-10-13-xikeng-reservoir-gnss-deployment %})：水位相对稳定的库区观测

</div>

<h2 id="results"><span data-lang-en>Results and validation</span><span data-lang-zh>结果与验证</span></h2>

<div data-lang-en markdown="1">

Field reports document the equipment and deployment. This section is reserved for measured results.

Site-level reports will pair retrieved and reference water-level time series where reference observations are available. Each report will document the comparison period, vertical datum and data coverage, then summarize bias, RMSE and residuals.

</div>
<div data-lang-zh markdown="1">

现场记录介绍设备和部署情况。本节用于发布后续实测结果。

后续按站发布水位反演序列。在取得同期参考水位的站点，将统一时间与高程基准，标明对比时段和有效数据覆盖率，并展示偏差、均方根误差（RMSE）及残差分析。

</div>

<div data-lang-en markdown="1">

Related project: [Dual-Antenna GNSS-R Water-Level Retrieval]({{ '/projects/dual-antenna-gnss-r-water-level/' | relative_url }}).

</div>
<div data-lang-zh markdown="1">

相关项目：[双天线GNSS-R水位反演]({{ '/projects/dual-antenna-gnss-r-water-level/' | relative_url }})。

</div>

</div>
