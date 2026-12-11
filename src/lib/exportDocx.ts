import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  ShadingType,
  ExternalHyperlink,
} from "docx";
import { getFilteredResume, patentsByCompany, companyHeading } from "./exportResume";

const FONT = "Malgun Gothic";

function p(text: string, opts: { bold?: boolean; size?: number; spacingAfter?: number } = {}) {
  return new Paragraph({
    spacing: { after: opts.spacingAfter ?? 80 },
    children: [new TextRun({ text, bold: opts.bold, size: opts.size ?? 20, font: FONT })],
  });
}

function h(text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel], size: number) {
  return new Paragraph({
    heading: level,
    spacing: { before: 240, after: 120 },
    children: [new TextRun({ text, bold: true, size, font: FONT, color: "1F2937" })],
  });
}

function bullet(text: string) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 20, font: FONT })],
  });
}

// "**굵게**"와 "[제목](URL)"이 섞인 한 줄을 Word 런으로 변환
function richRuns(text: string, size = 20): (TextRun | ExternalHyperlink)[] {
  const out: (TextRun | ExternalHyperlink)[] = [];
  const re = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), size, font: FONT }));
    if (m[1]) out.push(new TextRun({ text: m[1], bold: true, size, font: FONT }));
    else
      out.push(
        new ExternalHyperlink({
          link: m[3],
          children: [new TextRun({ text: m[2], size, font: FONT, color: "1D4ED8", underline: {} })],
        }),
      );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), size, font: FONT }));
  return out;
}

function labeled(label: string, text: string) {
  return bulletRich([new TextRun({ text: `${label}: `, bold: true, size: 20, font: FONT }), ...richRuns(text)]);
}

function bulletRich(children: (TextRun | ExternalHyperlink)[]) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children,
  });
}

const cellBorder = { style: BorderStyle.SINGLE, size: 4, color: "D1D5DB" };
const cellBorders = { top: cellBorder, bottom: cellBorder, left: cellBorder, right: cellBorder };

function tcell(text: string, opts: { bold?: boolean; shade?: string; width: number } = { width: 3120 }) {
  return new TableCell({
    borders: cellBorders,
    width: { size: opts.width, type: WidthType.DXA },
    shading: opts.shade ? { fill: opts.shade, type: ShadingType.CLEAR, color: "auto" } : undefined,
    margins: { top: 80, bottom: 80, left: 120, right: 120 },
    children: [new Paragraph({ children: [new TextRun({ text, bold: opts.bold, size: 20, font: FONT })] })],
  });
}

export async function exportDocx(templateId: string = "default") {
  const { tpl, data: r } = getFilteredResume(templateId);
  const S = new Set(tpl.sections);
  const children: (Paragraph | Table)[] = [];

  // Header
  children.push(
    new Paragraph({
      alignment: AlignmentType.LEFT,
      spacing: { after: 80 },
      children: [new TextRun({ text: `${r.name} (${r.nameEn})`, bold: true, size: 40, font: FONT })],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: `${r.title} · ${r.subtitle}`, italics: true, size: 22, font: FONT, color: "4B5563" })],
    }),
    new Paragraph({
      spacing: { after: 120 },
      children: [new TextRun({ text: r.headline, bold: true, size: 22, font: FONT, color: "1D4ED8" })],
    }),
    new Paragraph({
      spacing: { after: 120 },
      children: [
        new TextRun({ text: "Positioning Statement — ", bold: true, size: 20, font: FONT }),
        new TextRun({ text: r.valueProposition, size: 20, font: FONT }),
      ],
    }),
    p(`📍 ${r.location}  |  📧 ${r.email}  |  📞 ${r.phone}  |  🔗 ${r.linkedin}`, { size: 18, spacingAfter: 200 }),
  );

  // Summary
  if (S.has("summary")) {
    children.push(h("Executive Profile", HeadingLevel.HEADING_1, 28));
    r.summary.split(/\n\s*\n/).forEach((para) => children.push(p(para.trim(), { spacingAfter: 120 })));
    children.push(
      new Paragraph({
        spacing: { after: 200 },
        children: [
          new TextRun({ text: "Approach — ", bold: true, size: 20, font: FONT }),
          new TextRun({ text: r.approach, size: 20, font: FONT }),
        ],
      }),
    );
  }

  // Core Competencies
  if (S.has("competencies") && r.competencies.length) {
    children.push(h("Core Expertise", HeadingLevel.HEADING_1, 28));
    r.competencies.forEach((c) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${c.title}: `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: c.desc, size: 20, font: FONT }),
          ],
        }),
      ),
    );
  }

  // Expertise Matrix
  if (S.has("expertise") && r.expertiseMatrix.length) {
    children.push(h("Expertise Matrix", HeadingLevel.HEADING_1, 28));
    const matrixRows = [
      new TableRow({
        tableHeader: true,
        children: [
          tcell("Area", { bold: true, shade: "E5E7EB", width: 4680 }),
          tcell("Level", { bold: true, shade: "E5E7EB", width: 2340 }),
          tcell("Years", { bold: true, shade: "E5E7EB", width: 2340 }),
        ],
      }),
      ...r.expertiseMatrix.map(
        (e) =>
          new TableRow({
            children: [tcell(e.area, { width: 4680 }), tcell(e.level, { bold: true, width: 2340 }), tcell(e.years, { width: 2340 })],
          }),
      ),
    ];
    children.push(
      new Table({
        width: { size: 9360, type: WidthType.DXA },
        columnWidths: [4680, 2340, 2340],
        rows: matrixRows,
      }),
    );
  }

  // Key Achievements
  if (S.has("achievements") && r.keyAchievements.length) {
    children.push(h("Highlighted Impact", HeadingLevel.HEADING_1, 28));
    r.keyAchievements.forEach((k) => children.push(labeled(k.theme, k.statement)));
  }

  // Patents
  if (S.has("patents")) {
    children.push(h("Patents & Intellectual Property", HeadingLevel.HEADING_1, 28));
    children.push(bullet(`공보 규모: ${r.patents.total} (${r.patents.domestic} · ${r.patents.overseas})`));
    children.push(bullet(`출원 기간: ${r.patents.period}`));
    children.push(bullet(`기술 분야: ${r.patents.fields.join(" · ")}`));
    children.push(
      bulletRich([
        new TextRun({ text: "전체 특허 아카이브: ", bold: true, size: 20, font: FONT }),
        new ExternalHyperlink({
          link: r.patents.archiveUrl,
          children: [
            new TextRun({
              text: "DJJ Patent — 김성덕 특허 포트폴리오",
              size: 20,
              font: FONT,
              color: "1D4ED8",
              underline: {},
            }),
          ],
        }),
      ]),
    );
    children.push(bullet(`자료 기준: 공개 공보 ${r.patents.checkedDate} 확인 · 개별 특허의 현재 상태는 상세 페이지 참조`));
    children.push(h("Representative Patents", HeadingLevel.HEADING_2, 22));
    r.representativePatents.forEach((patent) => {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new ExternalHyperlink({
              link: patent.url,
              children: [
                new TextRun({
                  text: patent.title,
                  bold: true,
                  size: 20,
                  font: FONT,
                  color: "1D4ED8",
                  underline: {},
                }),
              ],
            }),
            new TextRun({ text: ` — ${patent.number} (${patent.year}) · ${patent.status}`, size: 20, font: FONT }),
          ],
        }),
        new Paragraph({
          spacing: { after: 100 },
          indent: { left: 720 },
          children: [new TextRun({ text: `${patent.category}: ${patent.desc}`, size: 18, font: FONT, color: "4B5563" })],
        }),
      );
    });
  }

  if (S.has("patents")) {
    children.push(h("회사별 특허 목록 (국내 출원 기준 · 해외·국제 문헌 병기)", HeadingLevel.HEADING_2, 22));
    patentsByCompany().forEach((g) => {
      children.push(p(g.heading, { bold: true }));
      g.lines.forEach((l) => children.push(bulletRich(richRuns(l, 18))));
    });
  }

  // Experience
  if (S.has("experience")) {
    children.push(h("Professional Experience", HeadingLevel.HEADING_1, 28));
    children.push(
      p(`Career Companies — ${[...r.companyInfo].reverse().map((c) => `${c.name} (${c.period})`).join(" → ")}`, { bold: true }),
    );
    const ch = companyHeading(r.currentRole.company);
    children.push(h(ch.title, HeadingLevel.HEADING_2, 26));
    children.push(p(ch.sub, { bold: true, spacingAfter: 120 }));
    children.push(p(`${r.currentRole.role} | ${r.currentRole.period} | ${r.currentRole.location}`, { bold: true, size: 22 }));
    children.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [new TextRun({ text: r.currentRole.sub, italics: true, size: 20, font: FONT, color: "4B5563" })],
      }),
    );
    children.push(p(r.currentRole.scope, { spacingAfter: 120 }));
    r.currentRole.responsibilities.forEach((x) => children.push(bullet(x)));
    children.push(p("Impact & Outcomes", { bold: true }));
    r.currentRole.impact.forEach((x) => children.push(bullet(x)));
    children.push(p("Selected Impact Cases", { bold: true }));
    r.currentRole.selectedCases.forEach((c) => children.push(labeled(c.name, c.desc)));
  }

  if (S.has("projects")) {
    children.push(p("Representative Projects (Cloud Era 2018+)", { bold: true }));
    r.recentProjects.forEach((proj) => {
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 40 },
          children: [
            new TextRun({ text: `[${proj.year}] ${proj.name} — `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: proj.desc, size: 20, font: FONT }),
          ],
        }),
        new Paragraph({
          spacing: { after: 80 },
          indent: { left: 720 },
          children: [new TextRun({ text: `Tags: ${proj.tags.join(", ")}`, size: 18, italics: true, font: FONT, color: "6B7280" })],
        }),
      );
    });
  }

  if (S.has("earlier") && r.careerStages.length) {
    let lastOrg = S.has("experience") ? r.currentRole.company : "";
    r.careerStages.forEach((st) => {
      if (st.org !== lastOrg) {
        const ch = companyHeading(st.org);
        children.push(h(ch.title, HeadingLevel.HEADING_2, 26));
        children.push(p(ch.sub, { bold: true, spacingAfter: 120 }));
        lastOrg = st.org;
      }
      children.push(
        new Paragraph({
          spacing: { before: 160, after: 80 },
          children: [new TextRun({ text: `${st.title} | ${st.period}`, bold: true, size: 22, font: FONT })],
        }),
      );
      children.push(p(st.scope, { spacingAfter: 120 }));
      st.bullets.forEach((b) => children.push(bulletRich(richRuns(b))));
      if (st.cases.length) {
        children.push(p("Selected Impact Cases", { bold: true }));
        st.cases.forEach((c) => children.push(labeled(c.name, c.desc)));
      }
    });
  }

  // Reflections
  if (S.has("reflections") && r.reflections.length) {
    children.push(h("Career Reflections", HeadingLevel.HEADING_1, 28));
    r.reflections.forEach((rf) => {
      children.push(h(`${rf.era}  (${rf.period})`, HeadingLevel.HEADING_2, 22));
      [
        ["수행한 역할", rf.role],
        ["주요 성과", rf.achievements],
        ["가장 인상 깊었던 점", rf.mostMemorable],
        ["가장 많이 배운 점", rf.lessons],
      ].forEach(([k, v]) =>
        children.push(
          new Paragraph({
            bullet: { level: 0 },
            spacing: { after: 60 },
            children: [
              new TextRun({ text: `${k}: `, bold: true, size: 20, font: FONT }),
              new TextRun({ text: v, size: 20, font: FONT }),
            ],
          }),
        ),
      );
    });
  }

  // Skills
  if (S.has("skills")) {
    children.push(h("Technical Skills", HeadingLevel.HEADING_1, 28));
    r.skillGroups.forEach((g) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${g.title}: `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: g.items.join(", "), size: 20, font: FONT }),
          ],
        }),
      ),
    );
  }

  // Certifications
  if (S.has("certifications")) {
    children.push(h("Certifications", HeadingLevel.HEADING_1, 28));
    r.certifications.forEach((c) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${c.name} — `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: `${c.org} (${c.year})`, size: 20, font: FONT }),
          ],
        }),
      ),
    );
  }

  // Leadership
  if (S.has("leadership")) {
    children.push(h("Leadership & People Management", HeadingLevel.HEADING_1, 28));
    [
      ["Team Size", r.leadership.teamSize],
      ["Mentoring", r.leadership.mentoring],
      ["Cross-Functional", r.leadership.crossFunctional],
    ].forEach(([k, v]) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${k}: `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: v, size: 20, font: FONT }),
          ],
        }),
      ),
    );
    r.leadership.bullets.forEach((b) => children.push(bullet(b)));
  }

  // Education
  if (S.has("education")) {
    children.push(h("Education", HeadingLevel.HEADING_1, 28));
    r.educationDetail.forEach((e) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${e.school} — `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: `${e.degree}${e.period ? ` (${e.period})` : ""}`, size: 20, font: FONT }),
          ],
        }),
      ),
    );
  }

  // Languages
  if (S.has("languages")) {
    children.push(h("Languages", HeadingLevel.HEADING_1, 28));
    r.languages.forEach((l) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `${l.name}: `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: l.level, size: 20, font: FONT }),
          ],
        }),
      ),
    );
  }

  // Speaking
  if (S.has("speaking")) {
    children.push(h("Speaking & Community", HeadingLevel.HEADING_1, 28));
    r.speaking.forEach((s) =>
      children.push(
        new Paragraph({
          bullet: { level: 0 },
          spacing: { after: 60 },
          children: [
            new TextRun({ text: `[${s.year}] `, bold: true, size: 20, font: FONT }),
            new TextRun({ text: `${s.title} — `, size: 20, font: FONT }),
            new TextRun({ text: s.venue, italics: true, size: 20, font: FONT, color: "6B7280" }),
          ],
        }),
      ),
    );
  }

  // Publications
  if (S.has("publications")) {
    children.push(h("Publications", HeadingLevel.HEADING_1, 28));
    children.push(p(r.publicationSummary, { bold: true }));
    children.push(h("『IT 미래를 혁신할 오픈소스SW』 시리즈", HeadingLevel.HEADING_2, 22));
    r.ossSeries.forEach((s) => {
      const titleRun = new TextRun({ text: `${s.n}. ${s.title}`, bold: true, size: 20, font: FONT, color: s.url ? "1D4ED8" : "111827", underline: s.url ? {} : undefined });
      const descRun = new TextRun({ text: ` — ${s.desc}`, size: 20, font: FONT });
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: s.url
            ? [new ExternalHyperlink({ link: s.url, children: [titleRun] }), descRun]
            : [titleRun, descRun],
        }),
      );
    });

    children.push(h("Articles & Talks", HeadingLevel.HEADING_2, 22));
    r.articles.forEach((a) => {
      const titleRun = new TextRun({ text: `「${a.title}」`, bold: true, size: 20, font: FONT, color: a.url ? "1D4ED8" : "111827", underline: a.url ? {} : undefined });
      const outletRun = new TextRun({ text: ` — ${a.outlet}`, size: 20, font: FONT });
      children.push(
        new Paragraph({
          spacing: { after: 60 },
          children: a.url
            ? [new ExternalHyperlink({ link: a.url, children: [titleRun] }), outletRun]
            : [titleRun, outletRun],
        }),
      );
    });
  }

  // Additional
  if (S.has("additional")) {
    children.push(h("Additional", HeadingLevel.HEADING_1, 28));
    children.push(labeled("Domain Coverage", r.domainCoverage.join(" · ")));
    children.push(labeled("Job Functions", r.jobFunctions.join(" · ")));
    children.push(labeled("Job Track", r.jobTrack.join(" → ")));
    children.push(labeled("Professional Interests", r.interests.join(" · ")));
    children.push(labeled("Core Strengths", r.strengths.join(" · ")));
  }

  // References
  if (S.has("references")) {
    children.push(h("References", HeadingLevel.HEADING_1, 28));
    children.push(p(r.references));
  }


  const doc = new Document({
    creator: r.name,
    title: `${r.name} Resume`,
    styles: {
      default: { document: { run: { font: FONT, size: 20 } } },
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 12240, height: 15840 },
            margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 },
          },
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `resume-${templateId}.docx`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
