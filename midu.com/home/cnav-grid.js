(function () {
  var PRODUCTS = [
    { title: "控制台", icon: "https://files.midu.cc/midu-admin/moduleFile/260108210412583.png", local: true },
    { title: "舆情通", icon: "https://files.midu.cc/midu-admin/moduleFile/260108210208050.png", href: "https://www.midu.com/transition?productType=5" },
    { title: "校对通", icon: "https://files.midu.cc/midu-admin/moduleFile/260108223738881.png", href: "https://www.midu.com/jdt-pro" },
    { title: "模力通", icon: "https://files.midu.cc/midu-admin/moduleFile/260226111029581.png", href: "https://www.midu.com/mlt-pro" },
    { title: "数察通DataQ", icon: "https://files.midu.cc/midu-admin/moduleFile/260715000649989.png", href: "https://www.midu.com/dataq-pro/" },
    { title: "索骥", icon: "https://files.midu.cc/midu-admin/moduleFile/260108210817225.png", href: "https://www.midu.com/transition?productType=1" },
    { title: "新媒通", icon: "https://files.midu.cc/midu-admin/moduleFile/260108221500619.png", href: "https://www.midu.com/xmt-pro/" },
    { title: "安巡通", icon: "https://files.midu.cc/midu-admin/moduleFile/260108221938111.png", href: "https://www.midu.com/axt-pro" },
    { title: "城感通", icon: "https://files.midu.cc/midu-admin/moduleFile/260108223902877.png", href: "https://www.midu.com/cgt-pro" },
    { title: "数咖", icon: "https://files.midu.cc/midu-admin/moduleFile/260108220736427.png", href: "https://www.midu.com/dataplus-pro-new/" },
    { title: "云能力", icon: "https://files.midu.cc/midu-admin/moduleFile/260108221851026.png", href: "https://www.midu.com/cloud-pro" },
    { title: "网信通", icon: "https://files.midu.cc/midu-admin/moduleFile/261016153738951.png", href: "https://wxt.midu.com/wxt/addSchemeAdmin" },
    { title: "AI Lab", icon: "https://files.midu.cc/midu-admin/moduleFile/260108213431908.png", href: "https://www.midu.com/michao" },
    { title: "定制服务", icon: "https://files.midu.cc/midu-admin/moduleFile/260108222631422.png", href: "https://www.midu.com/more/report" },
    { title: "智推服务", icon: "https://files.midu.cc/midu-admin/moduleFile/260108222755450.png", href: "https://www.midu.com/more/warning" },
    { title: "培训课程", icon: "https://files.midu.cc/midu-admin/moduleFile/260108223403160.png", href: "https://www.midu.com/hotpointschool/" },
    { title: "舆情案例库", icon: "https://files.midu.cc/midu-admin/moduleFile/260108223124624.png", href: "https://www.midu.com/alk-pro" }
  ];
  document.querySelectorAll(".md-cnav-grid").forEach(function (wrap) {
    if (wrap.querySelector(".md-cnav-pop")) return;
    var home = wrap.getAttribute("data-console") || "../";
    var pop = document.createElement("div");
    pop.className = "md-cnav-pop";
    pop.innerHTML = PRODUCTS.map(function (item) {
      var href = item.local ? home : item.href;
      var blank = item.local ? "" : ' target="_blank" rel="noopener"';
      return '<a href="' + href + '"' + blank + '><img src="' + item.icon + '" alt=""><span>' + item.title + "</span></a>";
    }).join("");
    wrap.appendChild(pop);
  });
})();
