---
layout: page
title: Projects
nav_title_zh: 项目
permalink: /projects/
nav: true
nav_order: 3
display_categories: [field-experiments, data, software]
horizontal: true
---

<!-- pages/projects.md -->

<div class="projects">
{% if site.enable_project_categories and page.display_categories %}
  <!-- Display categorized projects -->
  {% for category in page.display_categories %}
  <a id="{{ category }}" href=".#{{ category }}">
    <h2 class="category">
      {% if category == 'field-experiments' %}
        <span data-lang-en>Field experiments</span><span data-lang-zh>现场实验</span>
      {% elsif category == 'data' %}
        <span data-lang-en>Datasets</span><span data-lang-zh>数据集</span>
      {% elsif category == 'software' %}
        <span data-lang-en>Software</span><span data-lang-zh>软件</span>
      {% else %}
        {{ category }}
      {% endif %}
    </h2>
  </a>
  {% assign categorized_projects = site.projects | where: "category", category %}
  {% assign sorted_projects = categorized_projects | sort: "importance" %}
  <!-- Generate cards for each project -->
  {% if page.horizontal %}
  <div class="container">
    <div class="row row-cols-1">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid wide=true %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
  {% endfor %}

{% else %}

<!-- Display projects without categories -->

{% assign sorted_projects = site.projects | sort: "importance" %}

  <!-- Generate cards for each project -->

{% if page.horizontal %}

  <div class="container">
    <div class="row row-cols-1">
    {% for project in sorted_projects %}
      {% include projects_horizontal.liquid wide=true %}
    {% endfor %}
    </div>
  </div>
  {% else %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
  {% endif %}
{% endif %}
</div>
