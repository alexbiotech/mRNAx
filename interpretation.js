(() => {
  'use strict';
  const dialog=document.getElementById('result-reading-dialog');
  const close=document.getElementById('close-result-reading');
  const tabs=[...document.querySelectorAll('[data-output-kind]')];
  const panel=document.getElementById('result-reading-panel');
  const outputs={
    score:{title:'模型评分',subtitle:'同一任务下的相对估计',flow:['输入与数据分布','模型评分','独立数据或实验对照'],meaning:'分数帮助比较模型对候选的估计。只有任务、指标定义和计算条件一致时，排序才有可解释的共同基础。',boundary:'较高评分不能单独证明表达、稳定性、安全性或治疗效果。不同模型的分值通常不能直接相减。',checks:['指标定义、方向和单位','模型版本与训练数据覆盖','独立测试是否与训练数据重叠','排序在新样本中的不确定性'],link:'data-hub',action:'查看数据与模型'},
    structure:{title:'结构估计',subtitle:'依赖模型假设的结构描述',flow:['分子信息','结构或能量估计','独立结构与功能证据'],meaning:'结构图和能量估计描述计算模型下的可能状态，帮助阅读局部特征和不同结果之间的关系。',boundary:'预测结构不等于细胞中的唯一构象。更低的计算能量也不能直接等同更好的生物学功能。',checks:['使用的是预测还是实验结构','环境与模型假设是否写明','置信度和可替代解释','功能读数是否独立测量'],link:'data-hub',action:'查看数据与模型'},
    reference:{title:'公开参考',subtitle:'特定研究范围内的既有证据',flow:['原始来源','研究人群与测量','可适用的比较范围'],meaning:'论文、数据库和登记资料提供可追溯的比较对象。原始来源中的对象、测量方式和时间范围决定了可引用的结论。',boundary:'题名相似不保证实验条件可比；临床登记存在也不代表结果已经公布或有效性已获证实。',checks:['来源、日期与原始文献','样本、对照和测量终点','数据许可与使用范围','计算、实验与临床证据的层级'],link:'rules',action:'查看文献与规律'},
    measured:{title:'实测读数',subtitle:'明确条件下观察到的结果',flow:['样本与比较对象','观测及误差','复现与结论范围'],meaning:'实测数据支持对特定样本和条件的描述。对照、重复和误差分析帮助判断差异是否可靠。',boundary:'单次结果不能说明普遍适用性；预测与实测相关，也不自动证明因果关系。上传或绘图本身不会改变证据等级。',checks:['对照、重复与缺失数据','单位、测量误差和数据处理','预先定义的评价指标','外部复现与适用条件'],link:'benchmarks',action:'查看实验与基准'}
  };
  function render(kind){
    const r=outputs[kind]||outputs.score;
    tabs.forEach(b=>{const active=b.dataset.outputKind===kind;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;});
    panel.setAttribute('aria-labelledby','output-'+kind);
    panel.innerHTML=`<header><h2>${r.title}</h2><p>${r.subtitle}</p></header><ol class="evidence-path" aria-label="证据关系">${r.flow.map(x=>`<li>${x}</li>`).join('')}</ol><div class="reading-evidence-grid"><section><h3>它回答的问题</h3><p>${r.meaning}</p></section><section><h3>结论的边界</h3><p>${r.boundary}</p></section></div><section class="reading-checks"><h3>回到结果时，核对这些信息</h3><ul>${r.checks.map(x=>`<li>${x}</li>`).join('')}</ul></section><div class="reading-panel-footer"><p>此处解释输出类型，不生成候选或改变计算结果。</p><button type="button" class="reading-go" data-existing-view="${r.link}">${r.action}</button></div>`;
    panel.querySelector('[data-existing-view]').addEventListener('click',e=>{
      const target=e.currentTarget.dataset.existingView;dialog.close();
      document.querySelector(`.nav-tab[data-tab="${target}"]`)?.click();
    });
  }
  document.querySelectorAll('[data-open-reading]').forEach(b=>b.addEventListener('click',()=>{render('score');dialog.showModal();close.focus();}));
  tabs.forEach((b,i)=>{
    b.addEventListener('click',()=>render(b.dataset.outputKind));
    b.addEventListener('keydown',e=>{let next;
      if(e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;else return;
      e.preventDefault();render(tabs[next].dataset.outputKind);tabs[next].focus();
    });
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
  const tools=document.getElementById('mobile-workspace-tools');
  const mq=matchMedia('(max-width: 700px)');
  function compactTools(){if(tools)tools.open=!mq.matches;}
  compactTools();mq.addEventListener('change',compactTools);
  render('score');
})();
