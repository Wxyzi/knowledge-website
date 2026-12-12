"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3, BookOpen, ChartNoAxesColumn, ChevronDown, Clock, Compass,
  Heart, Info, LifeBuoy, ListChecks, MessageCircleMore, Route, Search,
  Settings, ShieldCheck, Tags, UserRound, Wrench
} from "lucide-react";
import AuthButton from "@/components/AuthButton";
import GlobalLanguageToggle from "@/components/GlobalLanguageToggle";
import HandbookDock from "@/components/HandbookDock";
import { createClient, getBrowserSupabaseConfig, hasSupabaseConfig } from "@/lib/supabase/client";

const primary = [
  ["/", Compass, "首页", "Home"],
  ["/articles", BookOpen, "知识笔记", "Notes", "笔记"],
  ["/terms", Tags, "术语表", "Terms", "术语"],
  ["/practice", ListChecks, "动手练习", "Practice", "练习"]
];

const paths = ["/paths", Route, "学习路径", "Paths"];
const resources = [
  ["/methods", ChartNoAxesColumn, "研究方法", "Methods"],
  ["/tools", Wrench, "工具教程", "Tools"],
  ["/search", Search, "站内检索", "Search"],
  ["/help", LifeBuoy, "使用帮助", "Help"],
  ["/privacy", ShieldCheck, "隐私说明", "Privacy"]
];
const personal = [
  ["/favorites", Heart, "我的收藏", "Saved"],
  ["/discussions", MessageCircleMore, "讨论广场", "Discuss"],
  ["/ai-history", Clock, "问答记录", "AI history"],
  ["/account", UserRound, "个人中心", "Account"]
];
const admin = [
  ["/admin", BookOpen, "后台说明", "Admin guide"],
  ["/admin/analytics", BarChart3, "学习数据", "Analytics"],
  ["/admin/ai-history", MessageCircleMore, "问答审阅", "AI review"],
  ["/settings", Settings, "网站设置", "Settings"],
  ["/changelog", Clock, "更新记录", "Updates"],
  ["/about", Info, "关于译研", "About"]
];

export default function Header({ readOnlyDemo = false }) {
  const pathname = usePathname();
  const desktopMenu = useRef(null);
  const [language, setLanguage] = useState("zh");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const isZh = language !== "en";
  const canBrowse = isLoggedIn || readOnlyDemo;
  const more = isZh ? "更多" : "More";
  const search = isZh ? "搜索" : "Search";

  useEffect(() => {
    const menu = desktopMenu.current;
    if (!menu) return;
    menu.open = false;
    function dismiss(event) {
      if (!menu.open) return;
      if (event.type === "keydown") {
        if (event.key !== "Escape") return;
        menu.querySelector("summary").focus();
      } else if (menu.contains(event.target)) return;
      menu.open = false;
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", dismiss);
    };
  }, [canBrowse, pathname, language]);

  useEffect(() => {
    let active = true;
    const config = getBrowserSupabaseConfig();

    if (!hasSupabaseConfig() || config.source !== "env") {
      setIsLoggedIn(false);
      setIsAdmin(false);
      return () => {
        active = false;
      };
    }

    const supabase = createClient();

    async function loadAdmin(user) {
      if (!active) return;
      if (!user) {
        setIsLoggedIn(false);
        setIsAdmin(false);
        return;
      }

      setIsLoggedIn(true);

      try {
        const { data: profile } = await supabase
          .from("profiles")
          .select("role")
          .eq("id", user.id)
          .maybeSingle();

        if (active) setIsAdmin(profile?.role === "admin");
      } catch {
        if (active) setIsAdmin(false);
      }
    }

    supabase.auth.getUser().then(({ data }) => loadAdmin(data.user || null));

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      loadAdmin(session?.user || null);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  const href = (path) => path + "?lang=" + language;
  const active = (path) => pathname === path ||
    (path === "/articles" && pathname.startsWith("/articles/")) ||
    (path === "/ai-history" && pathname.startsWith("/ai-chat/"));

  function link([path, Icon, zh, en], withIcon = false) {
    return (
      <Link key={path} href={href(path)} aria-current={active(path) ? "page" : undefined}
        onClick={() => { if (desktopMenu.current) desktopMenu.current.open = false; }}>
        {withIcon && <Icon size={17} aria-hidden="true" />}{isZh ? zh : en}
      </Link>
    );
  }

  const groups = [
    [isZh ? "学习资源" : "Resources", resources],
    ...(isLoggedIn ? [[isZh ? "我的研究" : "My research", personal]] : []),
    ...(isAdmin ? [[isZh ? "管理" : "Administration", admin]] : [])
  ];

  return (
    <header className="handbook-header" lang={isZh ? "zh-CN" : "en"}>
      <a className="skip-link" href="#main-content">{isZh ? "跳至正文" : "Skip to content"}</a>
      <div className="container handbook-top">
        <Link href={href("/")} className="handbook-brand">
          <span><BookOpen size={20} strokeWidth={1.8} aria-hidden="true" /></span>
          {isZh ? "译研知识库" : <>Yiyan<span className="handbook-full-name">&nbsp;Knowledge Base</span></>}
        </Link>

        {canBrowse && <>
          <nav className="handbook-rail" aria-label={isZh ? "主导航" : "Main navigation"}>
            {primary.map(item => link(item))}
            {link(paths)}
            <details ref={desktopMenu}>
              <summary>{more}<ChevronDown size={14} aria-hidden="true" /></summary>
              <div className="handbook-popover">
                {groups.map(([label, items]) => (
                  <div key={label} role="group" aria-label={label}>
                    {groups.length > 1 && <strong>{label}</strong>}
                    {items.map(item => link(item, true))}
                  </div>
                ))}
              </div>
            </details>
          </nav>
          <form className="handbook-find" action="/search" role="search" aria-label={search}>
            <input type="hidden" name="lang" value={language} />
            <input enterKeyHint="search" type="search" name="q" maxLength={600} aria-label={search}
              placeholder={isZh ? "搜索笔记全文" : "Search notes"} />
            <button type="submit" aria-label={search}><Search size={18} aria-hidden="true" /></button>
          </form>
          <Link href={href("/search")} className="handbook-search-link" aria-label={search}>
            <Search size={21} aria-hidden="true" />
          </Link>
        </>}

        <div className="handbook-actions nav">
          <GlobalLanguageToggle onChange={setLanguage} />
          {!readOnlyDemo && <AuthButton key={language} />}
        </div>
        {canBrowse && <HandbookDock language={language} primary={primary} paths={paths}
          groups={groups} active={active} pathname={pathname} />}
      </div>
    </header>
  );
}
