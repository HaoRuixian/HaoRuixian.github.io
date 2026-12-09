---
layout: page
title: Dual-Antenna GNSS-R Water-Level Retrieval
title_zh: 双天线GNSS-R水位反演
description: Synchronized direct and reflected observations using RHCP and LHCP antennas.
description_zh: 利用右旋与左旋圆极化天线同步观测直射和反射信号，开展水位反演。
permalink: /projects/dual-antenna-gnss-r-water-level/
img: assets/img/blog/haitian-yizhou-antennas.webp
importance: 2
category: field-experiments
---

<div class="research-project">

<div data-lang-en markdown="1">

This project uses paired right-hand (RHCP) and left-hand (LHCP) circularly polarized antennas to observe direct and water-reflected GNSS signals. The dual-channel configuration supports comparisons with conventional single-antenna GNSS-IR under matched field conditions.

</div>
<div data-lang-zh markdown="1">

本项目使用右旋圆极化（RHCP）和左旋圆极化（LHCP）天线配对观测 GNSS 直射与水面反射信号。在相同现场条件下，可与常规单天线 GNSS-IR 作对比。

</div>

<h2 id="deployments"><span data-lang-en>Field deployments</span><span data-lang-zh>实验部署</span></h2>

<div data-lang-en markdown="1">

- [Ningbo Hydrological Station]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %}) — Synchronized RHCP and LHCP observations
- [Haitian Yizhou, Hangzhou Bay Bridge]({% post_url 2026-11-19-haitian-yizhou-gnss-deployment %}) — Four-antenna platform with a shielded RHCP reference and an LHCP channel

</div>
<div data-lang-zh markdown="1">

- [宁波水文站]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %})：右旋与左旋天线同步观测
- [杭州湾跨海大桥海天一洲]({% post_url 2026-11-19-haitian-yizhou-gnss-deployment %})：四天线平台，含带铝底壳的右旋参考天线和左旋观测通道

</div>

<h2 id="results"><span data-lang-en>Results and validation</span><span data-lang-zh>结果与验证</span></h2>

<h3 id="ningbo"><span data-lang-en>Ningbo Hydrological Station: NB00 and NB03</span><span data-lang-zh>宁波水文站：NB00 与 NB03</span></h3>
<div data-lang-en markdown="1">

**The rooftop move did not improve retrieval completeness over the periods shown.** NB00 was the original installation extending over the water. On November 10, 2026 at approximately 15:00 local time (UTC+8), the equipment was moved to the rooftop (NB03) to test whether a higher installation could improve coverage. The new location also increased the distance to the water. Across accepted GNSS–float pairs, RMSE increased from **1.18 cm to 3.08 cm**, with the largest difference in the low-water class. See the [relocation field note]({% post_url 2026-11-10-ningbo-gnss-rooftop-relocation %}) for the installation photos.

</div>

<div data-lang-zh markdown="1">

**楼顶架设未改善图示时段内的反演完整性。** NB00 是原先伸出水面的安装位置。2026 年 11 月 10 日约 15:00（北京时间），为检验架高能否提高覆盖率，设备移至楼顶（NB03），距水面也更远。与有效浮子水位配对后，总体 RMSE 从 **1.18 cm 增至 3.08 cm**，低水位区间差距最大。安装前后照片见[设备调整记录]({% post_url 2026-11-10-ningbo-gnss-rooftop-relocation %})。

</div>

<h3 id="time-series"><span data-lang-en>1. Tidal tracking and residuals over time</span><span data-lang-zh>1. 潮汐跟踪与残差时间序列</span></h3>
<figure class="mx-auto my-4 text-center" style="max-width: 820px">
  <a href="{{ '/assets/img/blog/ningbo-dual-time-series.png' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-dual-time-series.png' | relative_url }}" alt="Water-level and GNSS minus float residual series before and after the November 10 relocation" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>Figure 1. Water-level and residual series. The dashed line marks relocation; gold ticks flag low or suspect float readings.</span><span data-lang-zh>图 1. 水位与残差序列。竖虚线标记迁站，金色短线标记浮子低水位或疑似异常时段。</span></figcaption>
</figure>
<div data-lang-en markdown="1">

Both installations track the tidal cycle. NB00 residuals cluster more tightly and show a gradual shift from slightly positive to slightly negative. After relocation, NB03 still follows the tidal pattern, but its residuals spread out and occasional outliers extend to tens of centimetres. The residual is GNSS minus float gauge, in centimetres.

</div>

<div data-lang-zh markdown="1">

两种布设都能跟踪潮汐涨落。NB00 残差较集中，其中心随时间由略偏正逐渐转为略偏负。迁站后 NB03 仍保留潮汐变化的总体形态，但残差明显更分散，个别异常达到数十厘米。残差按“GNSS 反演值减浮子读数”计算，单位为厘米。

</div>

<h3 id="errors"><span data-lang-en>2. Error distribution by water level</span><span data-lang-zh>2. 分水位误差与大误差尾部</span></h3>
<figure class="mx-auto my-4 text-center" style="max-width: 820px">
  <a href="{{ '/assets/img/blog/ningbo-dual-errors.png' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-dual-errors.png' | relative_url }}" alt="Signed errors, absolute-error exceedance and RMSE by water-level class for NB00 and NB03" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>Figure 2. Error distributions and RMSE compared using accepted GNSS–float pairs.</span><span data-lang-zh>图 2. 基于通过筛选的 GNSS–浮子配对样本，比较残差分布和分水位 RMSE。</span></figcaption>
</figure>
<div class="table-responsive" markdown="1">

| <span data-lang-en>Float-gauge level</span><span data-lang-zh>浮子水位分组</span>  |    NB00 RMSE / n |   NB03 RMSE / n |
| ---------------------------------------------------------------------------------- | ---------------: | --------------: |
| <span data-lang-en>All accepted pairs</span><span data-lang-zh>全部有效配对</span> | 1.18 cm / 17,570 | 3.08 cm / 5,335 |
| 0.20 m < h ≤ 0.70 m                                                                |  1.30 cm / 5,070 | 4.14 cm / 2,047 |
| h > 0.70 m                                                                         | 1.13 cm / 12,500 | 2.17 cm / 3,288 |

</div>
<div data-lang-en markdown="1">

The NB03 exceedance curve stays above NB00 and extends farther to the right, showing a larger fraction of sizeable errors and a heavier tail. Even above 0.70 m, NB03 has a larger RMSE. The two configurations cover different periods, so the results describe a before-and-after comparison. The increased distance and change in reflection geometry are plausible contributors, but this comparison does not isolate the effect of antenna height.

</div>

<div data-lang-zh markdown="1">

NB03 的绝对残差超限曲线整体更高、右尾更长，说明较大误差出现得更频繁。即便水位高于 0.70 m，NB03 的 RMSE 仍较大。两个安装阶段的观测时段不同，因此这是迁站前后对照。距水面增大及反射几何变化可能影响结果，仅凭这组对照无法单独量化架设高度的影响。

</div>

<h3 id="availability"><span data-lang-en>3. Product availability and the low-tide reference</span><span data-lang-zh>3. 反演完整性与低潮参考限制</span></h3>
<figure class="mx-auto my-4 text-center" style="max-width: 820px">
  <a href="{{ '/assets/img/blog/ningbo-dual-availability.png' | relative_url }}"><img class="img-fluid" src="{{ '/assets/img/blog/ningbo-dual-availability.png' | relative_url }}" alt="Daily product availability, installation handover and December 7–9 tidal cycles" loading="lazy"></a>
  <figcaption class="caption"><span data-lang-en>Figure 3. Daily product availability, the November 10 handover, and the final 72 hours shown (December 7–9).</span><span data-lang-zh>图 3. 逐日产出情况、11 月 10 日切换前后及图中最后 72 小时（12 月 7–9 日）。</span></figcaption>
</figure>
<div data-lang-en markdown="1">

The daily bars distinguish retrieved windows, short predictions and windows without a product. After the move, the observed fraction is generally lower and short predictions fill some gaps. Predictions are kept separate when interpreting completeness. Pair counts in Figure 2 are not coverage rates because the two phases have different durations.

The [June field report]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %}) documents sediment buildup in the stilling well, which can stop the float from following a falling water surface. Near some troughs in Figure 3, the float record stops or flattens while GNSS continues to show a decline. These intervals illustrate where GNSS may complement the gauge. The flagged float readings do not independently establish the true minimum water level, and the paired RMSE above does not validate those extreme lows.

</div>

<div data-lang-zh markdown="1">

逐日柱状图区分实测反演、短时预测和无产品窗口。迁至楼顶后，实测反演窗口的比例总体下降，短时预测补充了部分缺口。解读完整性时应将预测与实测分开。图 2 的配对数量也不能直接当作覆盖率，因为迁站前后时段长短不同。

[6 月部署记录]({% post_url 2026-06-17-ningbo-gnss-ir-field-experiment %})记录了水位井内的淤泥堆积。退潮时，浮子可能受到阻碍，无法继续随水面下降。图 3 中部分低潮谷附近的浮子记录中断或趋于平坦，而 GNSS 序列仍有下降趋势。这些时段体现了 GNSS 对浮子观测的补充潜力。被标记的浮子读数无法独立确认最低潮位，上述配对 RMSE 也不代表极低潮时段的反演精度。

</div>

<div data-lang-en markdown="1">

Related project: [Low-Cost GNSS-IR Water-Level Retrieval]({{ '/projects/low-cost-gnss-ir-water-level/' | relative_url }}).

</div>
<div data-lang-zh markdown="1">

相关项目：[低成本GNSS-IR水位反演]({{ '/projects/low-cost-gnss-ir-water-level/' | relative_url }})。

</div>

</div>
