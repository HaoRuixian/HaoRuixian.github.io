---
layout: page
title: Guestbook
nav_title_zh: 留言
permalink: /guestbook/
description: Leave a public note or ask a question about the site.
---

{% if site.waline_server_url and site.waline_server_url != empty %}
{% include anonymous-comments.liquid %}
{% else %}

<div data-lang-en markdown="1">

Questions about my research, field notes, or datasets are welcome. Messages are public and require a GitHub account.

[Leave a public message](https://github.com/HaoRuixian/HaoRuixian.github.io/issues/new?title=Guestbook%3A%20) · [Read existing messages](https://github.com/HaoRuixian/HaoRuixian.github.io/issues?q=is%3Aissue+Guestbook+in%3Atitle)

</div>

<div data-lang-zh markdown="1">

欢迎就研究、野外记录或数据集留言交流。留言公开，发表时需登录 GitHub。

[发表公开留言](https://github.com/HaoRuixian/HaoRuixian.github.io/issues/new?title=Guestbook%3A%20) · [查看已有留言](https://github.com/HaoRuixian/HaoRuixian.github.io/issues?q=is%3Aissue+Guestbook+in%3Atitle)

</div>

{% endif %}
