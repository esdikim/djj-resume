import { resumeData } from "@/data/resume";
import { patentList, PATENT_BASE_URL } from "@/data/patentList";
import { getTemplate, matchTags, type ResumeTemplate, type ResumeSectionId } from "@/data/templates";

// 마스터 데이터 + 템플릿 → 필터링된 이력서 데이터 반환
export function getFilteredResume(templateId: string = "default") {
  const tpl = getTemplate(templateId);
  const r = resumeData;
  function filter<T>(arr: readonly T[]): T[] {
    return (arr as readonly (T & { aud?: string[] })[]).filter((x) => matchTags(x.aud, tpl.tags));
  }
  return {
    tpl,
    data: {
      ...r,
      title: tpl.overrides?.title ?? r.title,
      subtitle: tpl.overrides?.subtitle ?? r.subtitle,
      headline: tpl.overrides?.headline ?? r.headline,
      valueProposition: tpl.overrides?.valueProposition ?? r.valueProposition,
      competencies: filter(r.competencies),
      expertiseMatrix: filter(r.expertiseMatrix),
      keyAchievements: filter(r.keyAchievements),
      earlierHighlights: filter(r.earlierHighlights),
      careerStages: filter(r.careerStages),
      reflections: filter(r.reflections),
    },
  };
}

// 회사별 특허 목록 — 마크다운 한 줄씩 (Word 내보내기도 같은 줄을 사용)
export function patentsByCompany() {
  return resumeData.companyInfo
    .map((c) => {
      const items = patentList.filter((p) => p.company === c.name);
      const years = items.map((p) => p.year).sort();
      return {
        company: c.name,
        heading: items.length ? `${c.name} — ${items.length}건 (${years[0]}–${years[years.length - 1]} 출원)` : "",
        lines: items.map(
          (p) =>
            `[${p.title}](${PATENT_BASE_URL}${p.id}) — ${p.id} (${p.year})${p.overseas.length ? ` · 해외·국제: ${p.overseas.join(", ")}` : ""} · ${p.status}`,
        ),
      };
    })
    .filter((g) => g.lines.length);
}

export function companyHeading(name: string) {
  const c = resumeData.companyInfo.find((x) => x.name === name);
  return { title: name, sub: c ? `${c.period} | ${c.focus}` : "" };
}

function has(sections: ResumeSectionId[], id: ResumeSectionId) {
  return sections.includes(id);
}

export function buildMarkdown(templateId: string = "default"): string {
  const { tpl, data: r } = getFilteredResume(templateId);
  const S = tpl.sections;
  const lines: string[] = [];

  lines.push(`# ${r.name} (${r.nameEn})`);
  lines.push(`**${r.title}** · ${r.subtitle}`);
  lines.push(``);
  lines.push(`> ${r.headline}`);
  lines.push(``);
  lines.push(`**Positioning Statement** — ${r.valueProposition}`);
  lines.push(``);
  lines.push(`📍 ${r.location}  |  📧 ${r.email}  |  📞 ${r.phone}  |  🔗 ${r.linkedin}`);
  lines.push(``);
  lines.push(`*Template: **${tpl.name}***`);
  lines.push(``);
  lines.push(`---`);
  lines.push(``);

  if (has(S, "summary")) {
    lines.push(`## Executive Profile`);
    r.summary.split(/\n\s*\n/).forEach((para) => {
      lines.push(para.trim());
      lines.push(``);
    });
    lines.push(`**Approach** — ${r.approach}`);
    lines.push(``);
  }
  if (has(S, "competencies") && r.competencies.length) {
    lines.push(`## Core Expertise`);
    r.competencies.forEach((c) => lines.push(`- **${c.title}**: ${c.desc}`));
    lines.push(``);
  }
  if (has(S, "expertise") && r.expertiseMatrix.length) {
    lines.push(`## Expertise Matrix`);
    lines.push(`| Area | Level | Years |`);
    lines.push(`|------|-------|-------|`);
    r.expertiseMatrix.forEach((e) => lines.push(`| ${e.area} | **${e.level}** | ${e.years} |`));
    lines.push(``);
  }
  if (has(S, "achievements") && r.keyAchievements.length) {
    lines.push(`## Highlighted Impact`);
    r.keyAchievements.forEach((k) => lines.push(`- **${k.theme}:** ${k.statement}`));
    lines.push(``);
  }
  if (has(S, "patents")) {
    lines.push(`## Patents & Intellectual Property`);
    lines.push(`- **공보 규모**: ${r.patents.total} (${r.patents.domestic} · ${r.patents.overseas})`);
    lines.push(`- **출원 기간**: ${r.patents.period}`);
    lines.push(`- **기술 분야**: ${r.patents.fields.join(" · ")}`);
    lines.push(`- **전체 특허 아카이브**: [DJJ Patent — 김성덕 특허 포트폴리오](${r.patents.archiveUrl})`);
    lines.push(`- **자료 기준**: 공개 공보 ${r.patents.checkedDate} 확인 · 개별 특허의 현재 상태는 상세 페이지 참조`);
    lines.push(``);
    lines.push(`### Representative Patents`);
    r.representativePatents.forEach((p) => {
      lines.push(`- **[${p.title}](${p.url})** — ${p.number} (${p.year}) · ${p.status}  \n  ${p.category}: ${p.desc}`);
    });
    lines.push(``);
    lines.push(`### 회사별 특허 목록 (국내 출원 기준 · 해외·국제 문헌 병기)`);
    patentsByCompany().forEach((g) => {
      lines.push(`**${g.heading}**`);
      g.lines.forEach((l) => lines.push(`- ${l}`));
      lines.push(``);
    });
  }
  if (has(S, "experience")) {
    lines.push(`## Professional Experience`);
    lines.push(
      `**Career Companies** — ${[...r.companyInfo].reverse().map((c) => `${c.name} (${c.period})`).join(" → ")}`,
    );
    lines.push(``);
    const ch = companyHeading(r.currentRole.company);
    lines.push(`### ${ch.title}`);
    lines.push(`**${ch.sub}**`);
    lines.push(``);
    lines.push(`**${r.currentRole.role} | ${r.currentRole.period} | ${r.currentRole.location}**  `);
    lines.push(`*${r.currentRole.sub}*`);
    lines.push(``);
    lines.push(r.currentRole.scope);
    lines.push(``);
    r.currentRole.responsibilities.forEach((x) => lines.push(`- ${x}`));
    lines.push(``);
    lines.push(`**Impact & Outcomes**`);
    r.currentRole.impact.forEach((x) => lines.push(`- ${x}`));
    lines.push(``);
    lines.push(`**Selected Impact Cases**`);
    r.currentRole.selectedCases.forEach((c) => lines.push(`- **${c.name}:** ${c.desc}`));
    lines.push(``);
  }
  if (has(S, "projects")) {
    lines.push(`**Representative Projects (Cloud Era 2018+)**`);
    r.recentProjects.forEach((p) =>
      lines.push(`- **[${p.year}] ${p.name}** — ${p.desc}  \n  Tags: ${p.tags.join(", ")}`),
    );
    lines.push(``);
  }
  if (has(S, "earlier") && r.careerStages.length) {
    // 현재 역할(experience)을 출력했다면 그 회사 머리글은 이미 나와 있다
    let lastOrg = has(S, "experience") ? r.currentRole.company : "";
    r.careerStages.forEach((st) => {
      if (st.org !== lastOrg) {
        const ch = companyHeading(st.org);
        lines.push(`---`);
        lines.push(``);
        lines.push(`### ${ch.title}`);
        lines.push(`**${ch.sub}**`);
        lines.push(``);
        lastOrg = st.org;
      }
      lines.push(`**${st.title} | ${st.period}**`);
      lines.push(``);
      lines.push(st.scope);
      lines.push(``);
      st.bullets.forEach((b) => lines.push(`- ${b}`));
      lines.push(``);
      if (st.cases.length) {
        lines.push(`**Selected Impact Cases**`);
        st.cases.forEach((c) => lines.push(`- **${c.name}:** ${c.desc}`));
        lines.push(``);
      }
    });
  }
  if (has(S, "reflections") && r.reflections.length) {
    lines.push(`## Career Reflections`);
    lines.push(`> 각 시기별로 **수행한 역할 / 주요 성과 / 가장 인상 깊었던 점 / 배운 점** 을 정리합니다.`);
    lines.push(``);
    r.reflections.forEach((rf) => {
      lines.push(`### ${rf.era}  \`${rf.period}\``);
      lines.push(`- **수행한 역할**: ${rf.role}`);
      lines.push(`- **주요 성과**: ${rf.achievements}`);
      lines.push(`- **가장 인상 깊었던 점**: ${rf.mostMemorable}`);
      lines.push(`- **가장 많이 배운 점**: ${rf.lessons}`);
      lines.push(``);
    });
  }
  if (has(S, "skills")) {
    lines.push(`## Technical Skills`);
    r.skillGroups.forEach((g) => lines.push(`- **${g.title}**: ${g.items.join(", ")}`));
    lines.push(``);
  }
  if (has(S, "certifications")) {
    lines.push(`## Certifications`);
    r.certifications.forEach((c) => lines.push(`- **${c.name}** — ${c.org} (${c.year})`));
    lines.push(``);
  }
  if (has(S, "leadership")) {
    lines.push(`## Leadership & People Management`);
    lines.push(`- **Team Size**: ${r.leadership.teamSize}`);
    lines.push(`- **Mentoring**: ${r.leadership.mentoring}`);
    lines.push(`- **Cross-Functional**: ${r.leadership.crossFunctional}`);
    r.leadership.bullets.forEach((b) => lines.push(`- ${b}`));
    lines.push(``);
  }
  if (has(S, "education")) {
    lines.push(`## Education`);
    r.educationDetail.forEach((e) =>
      lines.push(`- **${e.school}** — ${e.degree}${e.period ? ` (${e.period})` : ""}`),
    );
    lines.push(``);
  }
  if (has(S, "languages")) {
    lines.push(`## Languages`);
    r.languages.forEach((l) => lines.push(`- **${l.name}** — ${l.level}`));
    lines.push(``);
  }
  if (has(S, "speaking")) {
    lines.push(`## Speaking & Community`);
    r.speaking.forEach((s) => lines.push(`- **[${s.year}]** ${s.title} — *${s.venue}*`));
    lines.push(``);
  }
  if (has(S, "publications")) {
    lines.push(`## Publications`);
    lines.push(`**${r.publicationSummary}**`);
    lines.push(``);
    lines.push(`### 『IT 미래를 혁신할 오픈소스SW』 시리즈 (Samsung SDS 인사이트 리포트)`);
    r.ossSeries.forEach((s) =>
      lines.push(
        s.url
          ? `${s.n}. **[${s.title}](${s.url})** — ${s.desc}`
          : `${s.n}. **${s.title}** — ${s.desc}`,
      ),
    );
    lines.push(``);
    lines.push(`### Articles & Talks`);
    r.articles.forEach((a) =>
      lines.push(a.url ? `- 「[${a.title}](${a.url})」 — ${a.outlet}` : `- 「${a.title}」 — ${a.outlet}`),
    );
    lines.push(``);
  }
  if (has(S, "additional")) {
    lines.push(`## Additional`);
    lines.push(`- **Domain Coverage**: ${r.domainCoverage.join(" · ")}`);
    lines.push(`- **Job Functions**: ${r.jobFunctions.join(" · ")}`);
    lines.push(`- **Job Track**: ${r.jobTrack.join(" → ")}`);
    lines.push(`- **Professional Interests**: ${r.interests.join(" · ")}`);
    lines.push(`- **Core Strengths**: ${r.strengths.join(" · ")}`);
    lines.push(``);
  }
  if (has(S, "references")) {
    lines.push(`## References`);
    lines.push(r.references);
    lines.push(``);
  }
  return lines.join("\n");
}

export function buildPlainText(templateId: string = "default"): string {
  return buildMarkdown(templateId)
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1 ($2)")
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/^- /gm, "• ")
    .replace(/\s\s\n/g, "\n");
}

function download(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportMarkdown(templateId: string = "default") {
  download(`resume-${templateId}.md`, buildMarkdown(templateId), "text/markdown");
}

export function exportPlainText(templateId: string = "default") {
  download(`resume-${templateId}.txt`, buildPlainText(templateId), "text/plain");
}
