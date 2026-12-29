// ============================================================
// data.js — M.Div 강의 아카이브 데이터 (학기별 구조)
// 매주 강의노트 생성 후 이 파일만 업데이트하면 됩니다.
//
// 구조: SITE_DATA.semesters[] → 각 학기 { id, label, term, active, courses }
//   courses[과목키] = { meta, syllabus?, tools?, audio?, weeks[], narration? }
//   - meta: 과목 메타데이터 (코드·제목·영문·강조색 acc·설명)
//   - syllabus: 학업계획서 링크 (선택)
//   - tools: 과목 학습 도구/앱 (선택)
//   - audio: 과목 음성 자료 그룹 (선택)
//   - weeks: 주차별 강의 자료
//   각 week.files[] 에 type:'narration' 항목이 있으면 노트 낭독 음성으로 묶임
// ============================================================

const SITE_DATA = {

  semesters: [

    // ════════════════════════════════════════════════════════
    // 2026학년도 1학기
    // ════════════════════════════════════════════════════════
    {
      id: "2026-1",
      label: "2026학년도 1학기",
      term: "2026 Spring",
      active: false,
      courses: {

        greek: {
          meta: {
            code: "LANG 101", title: "헬라어 I", eng: "Koine Greek I", acc: "ag",
            desc: "코이네 그리스어 기초 문법. 알파벳부터 동사 변화까지, 신약 원문 독해를 위한 언어 기반을 다진다.",
            hasApps: true
          },
          tools: [
            {
              name: "헬라어 학습앱1",
              icon: "🔤",
              desc: "알파벳 · 플래시카드 · 퀴즈 · 문법 참고",
              href: "output/greek/night_greek_ver2.html",
              isNew: false
            },
            {
              name: "헬라어 학습앱2",
              icon: "📖",
              desc: "알파벳 발음 · 단어 · 동사변화 오디오 학습",
              href: "https://drumismylife.github.io/greek-study/",
              isNew: false
            },
            {
              name: "중간고사 시험공부 정리",
              icon: "📝",
              desc: "중간고사 대비 시험공부 총정리 학습 페이지",
              href: "output/greek/중간고사_시험공부정리.html",
              isNew: false
            },
            {
              name: "중간고사 퀴즈 앱",
              icon: "🧩",
              desc: "중간고사 대비 문법 퀴즈 — 직접 풀며 점검",
              href: "output/greek/greek-quiz.html",
              isNew: false
            },
            {
              name: "문법 전체 요약 정리",
              icon: "📋",
              desc: "1학기 헬라어 문법 전체 요약 — 기말 과제 제출용",
              href: "output/greek/greek-grammar-summary.html",
              isNew: false
            },
            {
              name: "기말고사 단어 정리 & 퀴즈",
              icon: "🔤",
              desc: "동사·명사·형용사·전치사·대명사 정리 + 3지선다 단어 퀴즈",
              href: "output/greek/greek-vocab.html",
              isNew: false
            },
            {
              name: "기말고사 단어시험 (심화형)",
              icon: "📝",
              desc: "기본형+변화형 4지선다 단어시험, 문제 수 선택 가능",
              href: "output/greek/greek-final-quiz.html",
              isNew: true
            },
            {
              name: "문법노트 PDF (쉬운설명+시험문제)",
              icon: "📕",
              desc: "헬라어 문법 쉬운 설명 + 시험 문제 수록 PDF",
              href: "output/greek/헬라어_문법노트_쉬운설명+시험문제.pdf",
              isNew: false
            },
            {
              name: "단어장 PDF",
              icon: "📗",
              desc: "기말고사 대비 헬라어 단어장 PDF",
              href: "output/greek/TalkFile_헬라어_단어장.pdf.pdf",
              isNew: true
            },
            {
              name: "기말고사 문장 해석",
              icon: "✍️",
              desc: "기말고사 대비 헬라어 문장 해석 연습",
              href: "output/greek/기말고사_문장해석.html",
              isNew: true
            },
            {
              name: "헬라어 기말 총정리",
              icon: "📚",
              desc: "기말고사 대비 핵심 문법·어휘 총정리",
              href: "output/greek/헬라어 기말 총정리.html",
              isNew: true
            }
          ],
          audio: [
            { category: "현재시제", tracks: [
              { name: "현재-수동 1", href: "output/greek/현재-수동1.mp3" },
              { name: "현재-수동 2", href: "output/greek/현재-수동2.mp3" }
            ]},
            { category: "미래시제", tracks: [
              { name: "미래-수동 1", href: "output/greek/미래-수동1.mp3" },
              { name: "미래-수동 2", href: "output/greek/미래-수동2.mp3" }
            ]},
            { category: "단순과거", tracks: [
              { name: "단순과거 능동 직설 1", href: "output/greek/헬라어-단순과거 능동 직설.mp3" },
              { name: "단순과거 능동 직설 2", href: "output/greek/헬라어-단순과거 능동 직설-2.mp3" },
              { name: "단순과거 수동 직설 1", href: "output/greek/헬라어-단순과거 수동 직설.mp3" },
              { name: "단순과거 수동 직설 2", href: "output/greek/헬라어-단순과거 수동 직설-2.mp3" },
              { name: "단순과거 중간 직설 1", href: "output/greek/헬라어-단순과거 중간 직설.mp3" },
              { name: "단순과거 중간 직설 2", href: "output/greek/헬라어-단순과거 중간 직설-2.mp3" }
            ]},
            { category: "미완료", tracks: [
              { name: "미완료 능동 직설 1", href: "output/greek/헬라어-미완료 능동 직설.mp3" },
              { name: "미완료 능동 직설 2", href: "output/greek/헬라어-미완료 능동 직설-2.mp3" },
              { name: "미완료 수동/중간 직설 1", href: "output/greek/헬라어-미완료  수동_중간 직설.mp3" },
              { name: "미완료 수동/중간 직설 2", href: "output/greek/헬라어-미완료  수동_중간 직설-2.mp3" }
            ]}
          ],
          weeks: [
            { week: 1, title: "수업커리큘럼 및 학습 전략", date: "2026.03.09", files: [
                 { type: "notes", label: "강의노트", href: "output/greek/week01.html" }
            ]},
            { week: 2, title: "알파벳 완성 · 이중모음 · 숨표 · 악센트 · 동사 기초", date: "2026.03.16", files: [
              { type: "notes", label: "강의노트", href: "output/greek/week02.html" },
              { type: "pdf", label: "헬라어I_노트정리(홍한나)PDF", href: "output/greek/week02b.pdf" }
            ] },
            { week: 3, title: "현재 능동태 · 수동태 · 중간태 직설법 / 미래 시제 맛보기", date: "2026.03.23", files: [
              { type: "notes", label: "강의노트", href: "output/greek/week03.html" }
            ] },
            { week: 4, title: "복습 & 미래 시제 & 과거 기본", date: "2026.03.30.", files: [
              { type: "notes", label: "강의노트", href: "output/greek/week04.html" },
              { type: "audio", label: "현재수동노래1", href: "output/greek/현재-수동1.mp3" }
            ] },
            { week: 5, title: "교수님 변경 및 복습", date: "2026.04.06.", files: [] },
            { week: 6, title: "시제/태 정리, 전체복습 등", date: "2026.04.13", files: [
              { type: "notes", label: "강의노트", href: "output/greek/week06.html" }
            ] },
            { week: 7, title: "동사의 시제 복습 & 명사(제2변화) 입문", date: "2026.04.20", files: [
                { type: "notes", label: "강의노트", href: "output/greek/week07.html" }
            ] },
            { week: 8, title: "8주차 강의노트", date: "2026.04.27", files: [
                { type: "notes", label: "강의노트", href: "output/greek/week08.html" }
            ] },
            { week: 9, title: "중간고사", date: "2026.05.04", files: [] },
            { week: 10, title: "어휘 · 명사 · 관사 · 관계대명사 · 형용사", date: "2026.05.11", files: [
                { type: "notes", label: "강의노트", href: "output/greek/week10.html" }
            ] },
            { week: 11, title: "형용사와 인칭대명사", date: "2026.05.18", files: [
                { type: "notes", label: "강의노트", href: "output/greek/week11.html" }
            ] },
            { week: 12, title: "형용사 · 인칭대명사 복습 + εἰμί 동사 · 지시대명사", date: "2026.05.25", files: [
                { type: "notes", label: "강의노트", href: "output/greek/week12.html" }
            ] },
            { week: 13, title: "부정사와 종속절", date: "2026.06", files: [] },
            { week: 14, title: "신약 본문 독해 실습", date: "2026.06", files: [] },
            { week: 15, title: "기말고사", date: "2026.06", files: [] },
          ]
        },

        min: {
          meta: {
            code: "MIN 201", title: "목회학", eng: "Pastoral Ministry", acc: "am",
            desc: "목회자의 정체성과 소명, 설교·예배·심방·상담의 실천 신학적 기초를 다룬다."
          },
          weeks: [
            { week: 1, title: "오리엔테이션 & 목회의 개념", date: "2026.03.09.", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week01.html" }
            ] },
            { week: 2, title: "목회란 무엇인가", date: "2026.03.16.", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week02.html" }
            ] },
            { week: 3, title: "목회와 목회자", date: "2026.03.23.", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week03.html" }
            ] },
            { week: 4, title: "목회자의 소명 & 목회와 목회자(2)", date: "2026.03.30", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week04.html" }
            ] },
            { week: 5, title: "목회자의 정체성과 자기 관리", date: "2026.4.6.", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week05.html" }
            ] },
            { week: 6, title: "목회자의 영성 관리", date: "2026.04.13.", files: [
              { type: "notes", label: "강의노트", href: "output/목회학/week06.html" }
            ] },
            { week: 7, title: "목회와 설교 & 목회자의 준비", date: "2026.04.20", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week07.html" }
            ] },
            { week: 8, title: "중간고사", date: "2026.05", files: [] },
            { week: 9, title: "목회 리더십 — 권력과 권위, 서번트 리더십", date: "2026.05.04", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week09.html" }
            ] },
            { week: 10, title: "현대인의 종교 성향 변화와 교회의 대응", date: "2026.05.11", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week10.html" }
            ] },
            { week: 11, title: "현대 목회와 예배", date: "2026.05.18", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week11.html" }
            ] },
            { week: 12, title: "목회와 교육 · 목회와 설교", date: "2026.05.25", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week12.html" }
            ] },
            { week: 13, title: "어떻게 목회할 것인가?", date: "2026.06.01", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week13.html" }
            ] },
            { week: 14, title: "목회와 소그룹", date: "2026.06.08", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week14.html" }
            ] },
            { week: 15, title: "건강한 교회를 세우기 위한 목회 방법", date: "2026.06.15", files: [
                { type: "notes", label: "강의노트", href: "output/목회학/week15.html" }
            ] },
          ]
        },

        phil: {
          meta: {
            code: "PHIL 301", title: "기독교철학", eng: "Christian Philosophy", acc: "ap",
            desc: "Friedo Ricken의 Religionsphilosophie를 중심으로 종교철학의 핵심 논제를 탐구한다."
          },
          weeks: [
            { week: 1, title: "기독교철학의 학습가이드", date: "2026.03.03.", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week01.html" }
            ] },
            { week: 2, title: "종교란 무엇인가", date: "2026.03.10.", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week02.html" }
            ] },
            { week: 3, title: "비트겐슈타인 신앙의 경험과 언어의 의미 & 사유에 한계를 짓기", date: "2026.03.17.", files: [
                { type: "notes", label: "강의노트1", href: "output/기독교철학/week03.html" },
                { type: "notes", label: "강의노트2", href: "output/기독교철학/week03b.html" }
            ] },
            { week: 4, title: "비트겐슈타인 문화적 가치와 철학|종교적 근본행위 · 윌리엄 제임스", date: "2026.03.24", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week04.html" },
                { type: "notes", label: "강의노트_업그레이드", href: "output/기독교철학/week04b.html" },
                { type: "audio", label: "음성노트정리", href: "output/기독교철학/음성강의정리.m4a" }
            ] },
            { week: 5, title: "윌리엄 제임스", date: "2026.03.31", files: [
                 { type: "notes", label: "강의노트", href: "output/기독교철학/week05.html" },
                 { type: "notes", label: "강의노트(업데이트)", href: "output/기독교철학/week05b.html" }
            ] },
            { week: 6, title: "레비나스 — 계시의 개념과 메시아적 종교", date: "2026.04.07", files: [
                 { type: "notes", label: "강의노트", href: "output/기독교철학/week06.html" },
                 { type: "notes", label: "강의노트(업데이트)", href: "output/기독교철학/week06b.html" }
            ] },
            { week: 7, title: "찰스 샌더스 퍼스", date: "2026.04.14", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week07.html" }
            ] },
            { week: 8, title: "중간고사", date: "2026.05", files: [] },
            { week: 9, title: "존 헨리 뉴먼", date: "2026.04.29", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week09.html" }
            ] },
            { week: 10, title: "템플 그랜딘을 통해 사유하기", date: "2026.05.05", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week10.html" }
            ] },
            { week: 11, title: "임마누엘 칸트", date: "2026.05.12", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week11.html" },
                { type: "notes", label: "임마누엘 칸트", href: "output/기독교철학/week11b.html" }
            ] },
            { week: 12, title: "폴 리쾨르 — 실재에 관한 탐구로서의 철학과 신학", date: "2026.05.19", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week12.html" },
                { type: "notes", label: "폴 리쾨르 — 해석학과 신학적 자기 이해", href: "output/기독교철학/week12b.html" }
            ] },
            { week: 13, title: "슐라이어마허 — 종교의 장애와 본질에 대하여", date: "2026.05.26", files: [
                { type: "notes", label: "강의노트", href: "output/기독교철학/week13.html" }
            ] },
            { week: 14, title: "기독교 윤리의 철학적 기초", date: "2026.06", files: [] },
            { week: 15, title: "기말고사", date: "2026.06", files: [] },
          ]
        },

        nt: {
          meta: {
            code: "NT 401", title: "신약성서 I", eng: "New Testament I", acc: "an",
            desc: "공관복음 개론, 마태복음의 신학적 구조와 기독론, 편집비평적 관점에서의 분석."
          },
          audio: [
            { category: "누가복음-사도행전 요약", tracks: [
              { name: "누가복음-사도행전 요약 1", href: "output/신약성서I/누가복음-사도행전 요약ver1.m4a" },
              { name: "누가복음-사도행전 요약 2", href: "output/신약성서I/누가복음-사도행전 요약ver2.m4a" }
            ]}
          ],
          weeks: [
            { week: 1, title: "신구약 중간기 & 수전절", date: "2026.03.05.", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week01.html" }
            ] },
            { week: 2, title: "마태복음 개론 + 신약성서의 세계", date: "2026.03.12.", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week02.html" }
            ] },
            { week: 3, title: "신약성서의 세계와 신약의 문헌들", date: "2026.03.19.", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week03.html" }
            ] },
            { week: 4, title: "신약 27권 구조 · 정경 · 본문비평 · 석의", date: "2026.03.26.", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week04.html" }
            ] },
            { week: 5, title: "마가복음 — 고난받는 종의 복음서", date: "2026.04.02.", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week05.html" }
            ] },
            { week: 6, title: "사회인류학의 도움을 받아 신약성서 이해하기", date: "2026.04.09", files: [
              { type: "notes", label: "강의노트", href: "output/신약성서I/week06.html" },
              { type: "notes", label: "중간고사 문제 안내 & 준비 가이드", href: "output/신약성서I/week06b.html" }
            ] },
            { week: 7, title: "마가복음 남은 이야기 + 누가복음 도입", date: "2026.04", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week07.html" }
            ] },
            { week: 8, title: "중간고사", date: "2026.05", files: [] },
            { week: 9, title: "누가복음 전체 정리", date: "2026.04.30", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week09.html" }
            ] },
            { week: 10, title: "누가복음 마지막 이야기", date: "2026.05.07", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week10.html" }
            ] },
            { week: 11, title: "요한복음 — 첫 이야기", date: "2026.05.14", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week11.html" }
            ] },
            { week: 12, title: "12주차 요한복음 두 번째 이야기", date: "2026.05.21", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week12.html" }
            ] },
            { week: 13, title: "사도행전 첫 번째 이야기", date: "2026.05.28", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week13.html" }
            ] },
            { week: 14, title: "사도행전 두 번째(마지막) 이야기", date: "2026.06.04", files: [
                { type: "notes", label: "강의노트", href: "output/신약성서I/week14.html" }
            ] },
            { week: 15, title: "기말고사", date: "2026.06", files: [] },
          ]
        },

        hist: {
          meta: {
            code: "HIST 201", title: "교회사개론 I", eng: "Church History I", acc: "ah",
            desc: "초대교회부터 종교개혁까지, 기독교 역사의 흐름과 신학적 사건들을 개괄한다."
          },
          weeks: [
            { week: 1, title: "기독교 교회사 입문", date: "2026.03.06", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week01.html" }
            ] },
            { week: 2, title: "기독교 형성과 사도시대 I 예수와 유대교의 연관성·분파", date: "2026.03.13", files: [
              { type: "notes", label: "강의노트", href: "output/교회사/week02.html" }
            ] },
            { week: 3, title: "기독교 형성과 사도시대 II", date: "2026.03.20", files: [
                { type: "notes", label: "강의노트1", href: "output/교회사/week03.html" },
                { type: "notes", label: "강의노트2", href: "output/교회사/week03b.html" }
            ] },
            { week: 4, title: "예루살렘과 그 너머 & 사도 바울", date: "2026.03.27", files: [
               { type: "notes", label: "강의노트", href: "output/교회사/week04.html" }
            ] },
            { week: 5, title: "바울 이후 기독교 — 지리적 확장·선교·핍박과 변증", date: "2026.4.3", files: [
               { type: "notes", label: "강의노트", href: "output/교회사/week05.html" }
            ] },
            { week: 6, title: "8장 함께 사는 삶", date: "2026.04", files: [
               { type: "notes", label: "강의노트", href: "output/교회사/week06.html" }
            ] },
            { week: 7, title: "교회사개론 I — Historia Ecclesiae", date: "2026.04.17", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week07.html" }
            ] },
            { week: 8, title: "이슬람교에 대한 이해", date: "2026.04.24", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week08.html" }
            ] },
            { week: 9, title: "제3부 새로운 상황 (AD 175–313)", date: "2026.05.01", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week09.html" }
            ] },
            { week: 10, title: "기독교 로마제국시대 II", date: "2026.05.08", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week10.html" }
            ] },
            { week: 11, title: "11주차: 기독론 공의회 · 수도원 운동 · 어거스틴", date: "2026.05.15", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week11.html" }
            ] },
            { week: 12, title: "어거스틴 심화 · 교황제도 · 동서 교회 분열", date: "2026.05.22", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week12.html" }
            ] },
            { week: 13, title: "중세 기독교 시대 I", date: "2026.05.29", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week13.html" }
            ] },
            { week: 14, title: "14주차: 중세기독교 시대 II", date: "2026.06.05", files: [
                { type: "notes", label: "강의노트", href: "output/교회사/week14.html" }
            ] },
            { week: 15, title: "기말고사", date: "2026.06", files: [] },
          ]
        }

      }
    },

    // ════════════════════════════════════════════════════════
    // 2026학년도 여름 계절학기 (구조만 — 과목 확정 시 채움, 보통 2과목)
    // ════════════════════════════════════════════════════════
    {
      id: "2026-summer",
      label: "2026학년도 여름 계절학기",
      term: "2026 Summer",
      active: false,
      courses: {

        greek2: {
          meta: {
            code: "LANG 102", title: "헬라어 II", eng: "Koine Greek II", acc: "ag",
            desc: "코이네 그리스어 중급(안호준·장석조 교재) — 동사상(verbal aspect) 중심으로 부정과거·완료·분사·명령법 등 동사 체계를 확장하고 신약 본문 해석에 적용한다.",
            hasApps: true
          },
          syllabus: { href: "output/2026-summer/greek2/syllabus.html", type: "syllabus" },
          tools: [
            {
              name: "1학기 총정리 → 헬라어 II 준비",
              icon: "🌉",
              desc: "1학기 전체 패러다임 복습 + 2학기 예습 브릿지 (메이첸 기준)",
              href: "output/2026-summer/greek2/greek-bridge-1to2.html",
              isNew: true
            },
            {
              name: "주기도문(마 6:9–13) 암송 자료",
              icon: "🙏",
              desc: "단어별 한글 음가·뜻 + 절별 한글 번역 — 암송 과제용",
              href: "output/2026-summer/greek2/lordprayer.html",
              isNew: true
            },
          ],
          weeks: [
            { week: 1, title: "오리엔테이션 + 복습1 — 알파벳·억양·음절, 동사(1-1) 현재 능동, 명사 2변화·관사, 명사 1변화", date: "2026.06.29", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week01.html" }
            ] },
            { week: 2, title: "복습2 — 형용사 1·2변화, 전치사·인칭대명사, 동사(1-2) 현재 중·수동, 동사(2) 미완료, 부사(1), 명사 3변화·부정어", date: "2026.06.29", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week02.html" }
            ] },
            { week: 3, title: "동사(3-1) — 직설법 부정과거 능동·중간태", date: "2026.06.30", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week03.html" }
            ] },
            { week: 4, title: "동사(3-2) — 부정과거 수동태 · 수사 · 부사", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week04.html" }
          ] },
            { week: 5, title: "단축동사(직설법) · 지시대명사", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week05.html" }
          ] },
            { week: 6, title: "헬라어 II — 6주차 유음동사(직설법)·재귀대명사", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week06.html" }
          ] },
            { week: 7, title: "동사④ 직설법 미래시제 — 15과", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week07.html" }
          ] },
            { week: 8, title: "중간고사 (11–15과, 본문 해석 위주)", date: "2026.07.03", files: [] },
            { week: 9, title: "동사(5) 직설법 현재완료·과거완료 — 16과", date: "2026.07.06", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week09.html" }
            ] },
            { week: 10, title: "분사(1) 현재시제 — 17과", date: "2026.07.06", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week10.html" }
            ] },
            { week: 11, title: "분사(2) 부정과거시제 — 18과", date: "2026.07.07", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week11.html" }
            ] },
            { week: 12, title: "분사(3) 완료·미래시제 — 19과", date: "2026.07.07", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week12.html" }
            ] },
            { week: 13, title: "명령법 — 20과", date: "2026.07.09", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week13.html" }
            ] },
            { week: 14, title: "남은 문법 정리 — 접속사·관계대명사, 가정법, 형용사(2)·부사(3), 부정사(법) (시험범위 제외)", date: "2026.07.09", files: [
                { type: "notes", label: "강의노트", href: "output/2026-summer/greek2/week14.html" }
            ] },
            { week: 15, title: "기말고사 (16–20과, 본문 해석 위주)", date: "2026.07.10", files: [] },
          ]
        },

        worship: {
          meta: {
            code: "WOR 61087", title: "예배기획", eng: "Worship Design", acc: "ap",
            desc: "예배의 성경적·신학적 기초 위에 예배 구조·교회력·음악·멀티미디어를 이해하고, 각 교회 현실에 맞는 예배 기획안을 작성하는 이론+적용 과목(김은영, 온라인)."
          },
          syllabus: { href: "output/2026-summer/worship/syllabus.html", type: "syllabus" },
          weeks: [
            { week: 1, title: "오리엔테이션 · 수업 안내", date: "2026.06.29", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week01.html" }
          ] },
            { week: 2, title: "예배란 무엇인가 · 성경 속 예배 모델 · 예배 발전사", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week02.html" }
          ] },
            { week: 3, title: "예배의 구조와 순서", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week03.html" }
          ] },
            { week: 4, title: "예배와 음악 · 회중 찬송의 이해", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week04.html" }
          ] },
            { week: 5, title: "교회력의 이해와 예배 기획", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week05.html" }
          ] },
            { week: 6, title: "예배기획 과제 사례 분석 — 종려주일 예배", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week06.html" }
          ] },
            { week: 7, title: "예배 형식과 악기의 이해", date: "2026.06.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-summer/worship/week07.html" }
          ] },
            { week: 8, title: "중간고사 — 교회력 절기 예배 기획안 제출", date: "2026.07.05", files: [] },
            { week: 9, title: "침례교 예배와 특별 예배 기획 — 정체성·목적에 따른 특별 예배", date: "", files: [] },
            { week: 10, title: "열린예배와 한국교회 — 예배학적 관점·영상 분석", date: "", files: [] },
            { week: 11, title: "세대통합예배 — 모든 세대가 함께 드리는 예배", date: "", files: [] },
            { week: 12, title: "블렌디드 워십 — 이해와 예배 사역 적용", date: "", files: [] },
            { week: 13, title: "예배 기획을 위한 사례 연구 — 다양한 예배 관찰·분석", date: "", files: [] },
            { week: 14, title: "중간과제 리뷰 — 우수 기획안 3–4개 공유·분석", date: "", files: [] },
            { week: 15, title: "기말고사 — 나의 1년 예배 계획안 제출", date: "2026.07.10", files: [] },
          ]
        }

      }
    },

    // ════════════════════════════════════════════════════════
    // 2026학년도 2학기 (구조만 — 과목 확정 시 채움)
    // ════════════════════════════════════════════════════════
    {
      id: "2026-2",
      label: "2026학년도 2학기",
      term: "2026 Fall",
      active: false,
      courses: {

        nt2: {
          meta: {
            title: "신약성서2",
            desc: "2026학년도 2학기 신규 편입 과목 — 학업계획서 확정 시 상세 내용 추가 예정."
          },
          tools: [
            {
              name: "중간고사 대비 공부자료",
              icon: "📝",
              desc: "시험 준비 가이드 — 7주차 교수 설명 포함: 무엇을 쓰고 무엇을 복습할지, 항목별 방향·실례·근거 원문",
              href: "output/2026-2/nt2/midterm_study.html",
              isNew: true
            },
            {
              name: "기말고사 OX 연습 (연습용)",
              icon: "⭕",
              desc: "노트 정리 과정에서 만든 연습용 OX 187문제(교수님 문제 아님) — 21개 단원별 풀기·실전 15문제, 고르면 바로 정답과 강의 근거",
              href: "output/2026-2/nt2/nt2_final_ox.html",
              isNew: true
            }
          ],
          weeks: [
            { week: 1, title: "수업소개 — 교과목 개관·목표·북 리포트 안내", date: "2026.09.07", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week01.html" }
          ] },
            { week: 2, title: "고대 그레코-로만 세계의 서신들과 신약성서 개론", date: "2026.09.14", files: [
            { type: "guide", label: "바울 개론 참고서", href: "output/2026-2/nt2/guide_paul_intro.html" },
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week02.html" }
          ] },
            { week: 3, title: "바울과 그의 서신들 개관", date: "2026.09.21", files: [
            { type: "guide", label: "로마서 참고서", href: "output/2026-2/nt2/guide_romans.html" },
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week03.html" }
          ] },
            { week: 4, title: "로마서", date: "2026.09.28", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week04.html" }
          ] },
            { week: 5, title: "고린도전서와 고린도후서", date: "2026.10.05", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week05.html" },
            { type: "guide", label: "고린도전서 참고서", href: "output/2026-2/nt2/guide_1corinthians.html" },
            { type: "guide", label: "고린도후서 참고서", href: "output/2026-2/nt2/guide_2corinthians.html" }
          ] },
            { week: 6, title: "갈라디아서와 바울 이해", date: "2026.10.12", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week06.html" }
          ] },
            { week: 7, title: "에베소서와 빌립보서", date: "2026.10.19", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week07.html" }
          ] },
            { week: 8, title: "", date: "", files: [] },
            { week: 9, title: "골로새서 · 빌레몬서", date: "2026.11.02", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week09.html" }
          ] },
            { week: 10, title: "데살로니가전서 · 데살로니가후서", date: "2026.11.09", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week10.html" }
          ] },
            { week: 11, title: "디모데전서 · 디모데후서 · 디도서 (목회서신)", date: "2026.11.16", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week11.html" }
          ] },
            { week: 12, title: "목회서신 마무리 · 히브리서 (Πρὸς Ἑβραίους)", date: "2026.11.23", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week12.html" }
          ] },
            { week: 13, title: "야고보서 · 베드로전서 · 베드로후서", date: "2026.11.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week13.html" }
          ] },
            { week: 14, title: "유다서 · 요한일서·이서·삼서 · 요한계시록", date: "2026.12.07", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/nt2/week14.html" }
          ] },
            { week: 15, title: "", date: "", files: [] }
          ]
        },

        hist2: {
          meta: {
            title: "교회사2",
            desc: "2026학년도 2학기 신규 편입 과목 — 학업계획서 확정 시 상세 내용 추가 예정."
          },
          weeks: [
            { week: 1, title: "", date: "", files: [] },
            { week: 2, title: "", date: "", files: [] },
            { week: 3, title: "3주차 마틴 루터와 제1세대 종교개혁", date: "2026.09.15", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week03.html" }
          ] },
            { week: 4, title: "4주차 쯔빙글리와 칼빈의 종교개혁", date: "2026.09.22", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week04.html" }
          ] },
            { week: 5, title: "5주차 영국 종교개혁과 청교도운동, 그리고 미국 교단의 성립", date: "2026.09.29", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week05.html" }
          ] },
            { week: 6, title: "이성과 부흥의 시대 — 근대 철학과 경건주의의 탄생", date: "2026.10.06", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week06.html" }
          ] },
            { week: 7, title: "대각성운동과 감리교 운동 — 알미니우스주의, 에드워즈, 휫필드", date: "2026.10.13", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week07.html" }
          ] },
            { week: 8, title: "중간고사", date: "2026.10.20", files: [] },
            { week: 9, title: "웨슬리와 감리교, 미국의 독립전쟁과 개신교", date: "2026.10.27", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week09.html" }
          ] },
            { week: 10, title: "진보의 시대와 제2차 대각성운동", date: "2026.11.03", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week10.html" }
          ] },
            { week: 11, title: "찰스 피니·성결운동·선교·분열", date: "2026.11.10", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week11.html" }
          ] },
            { week: 12, title: "초월주의·성결운동·유토피아 공동체·몰몬교", date: "2026.11.17", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week12.html" }
          ] },
            { week: 13, title: "밀러파·박애주의·사회개혁·노예제와 교단 분열 — 개신교에 대한 위협(1865-1918)과 근본주의의 출발", date: "2026.11.24", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/hist2/week13.html" }
          ] },
            { week: 14, title: "", date: "", files: [] },
            { week: 15, title: "", date: "", files: [] }
          ]
        },

        evan: {
          meta: {
            title: "전도학",
            desc: "2026학년도 2학기 신규 편입 과목 — 학업계획서 확정 시 상세 내용 추가 예정."
          },
          tools: [
            {
              name: "기말고사 연습 문제지",
              icon: "📝",
              desc: "기말고사 자주색(시험) 부분 빈칸 100개 — 문제마다 채점 버튼으로 바로 정답 확인",
              href: "output/2026-2/evan/final_quiz.html",
              isNew: true
            },
            {
              name: "기말고사 랜덤 문제 게임 (객관식)",
              icon: "🎲",
              desc: "카드 34장 무작위 — 모든 빈칸 3지선다, 틀린 카드는 다시 나옴",
              href: "output/2026-2/evan/final_game.html",
              isNew: true
            },
            {
              name: "기말고사 랜덤 문제 게임 (주관식)",
              icon: "✍️",
              desc: "모든 빈칸을 직접 입력 — 카드 34장 무작위, 암송 구절은 장절 없이 써도 정답",
              href: "output/2026-2/evan/final_game_typed.html",
              isNew: true
            },
            {
              name: "중간고사 연습 문제지",
              icon: "📝",
              desc: "중간고사 공란 기준 빈칸 184개 — 문제마다 채점 버튼으로 바로 정답 확인(48번 논문 문제 포함)",
              href: "output/2026-2/evan/midterm_quiz.html",
              isNew: true
            },
            {
              name: "중간고사 랜덤 문제 게임",
              icon: "🎲",
              desc: "카드 45장을 무작위로 — 긴 답은 3지선다, 짧은 답은 직접 입력, 틀린 카드는 다시 나옴, 전반부(1~26)·후반부(27~48) 선택",
              href: "output/2026-2/evan/midterm_game.html",
              isNew: true
            },
            {
              name: "중간고사 랜덤 문제 게임 (주관식)",
              icon: "✍️",
              desc: "모든 빈칸을 직접 입력 — 카드 45장 무작위, 틀린 카드는 다시 나옴, 전반부(1~26)·후반부(27~48) 선택",
              href: "output/2026-2/evan/midterm_game_typed.html",
              isNew: true
            }
          ],
          weeks: [
            { week: 1, title: "오리엔테이션 — 소그룹 가이드라인·자기소개·강의소개", date: "2026.09.10", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week01.html" }
          ] },
            { week: 2, title: "복음이란 (1) — 하나님은 누구신가 · 인간의 문제", date: "2026.09.10", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week02.html" }
          ] },
            { week: 3, title: "복음이란 (2) — 하나님의 해법 · 인간의 반응(회개)", date: "2026.09.17", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week03.html" }
          ] },
            { week: 4, title: "전도의 어원 및 정의 — 구약·신약의 성경적 어원과 신학적 정의", date: "2026.09.24", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week04.html" }
          ] },
            { week: 5, title: "복음이란 (3) — 참된 믿음 · 성령 충만한 삶(성화)", date: "2026.10.01", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week05.html" }
          ] },
            { week: 6, title: "구원의 서정 — 칼빈주의와 알미니안주의", date: "2026.10.08", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week06.html" }
          ] },
            { week: 7, title: "구원의 서정 — 회심·칭의·양자됨·성화·견인", date: "2026.10.15", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week07.html" }
          ] },
            { week: 8, title: "", date: "", files: [] },
            { week: 9, title: "구원의 서정 마무리 — 영화·전체 교훈 / 전도의 3단계 ① 전략적 중보기도", date: "2026.10.29", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week09.html" }
          ] },
            { week: 10, title: "전도의 3단계 (2) — Ⅰ. 전략적 중보기도 ② 삼겹줄 기도 · ③ 영적 전쟁 / Ⅱ. 사랑의 섬김", date: "2026.11.05", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week10.html" }
          ] },
            { week: 11, title: "온라인 강의 — 8강 영유아의 구원가능성 · 13강 기독교 변증학", date: "2026.11.12", files: [
            { type: "notes", label: "강의노트 (8강)", href: "output/2026-2/evan/week11_lec8.html" },
            { type: "notes", label: "강의노트 (13강)", href: "output/2026-2/evan/week11_lec13.html" }
          ] },
            { week: 12, title: "전도의 3단계 (3) — 타이밍을 보아 권면 / 복음전도의 모델 ① 콜먼의 8원리", date: "2026.11.19", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week12.html" }
          ] },
            { week: 13, title: "복음전도의 모델 ② 헨리 블랙가비 — 패턴보다 하나님의 음성 / 10강 Follow up(양육)과 기초성경공부 교재", date: "2026.11.26", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week13.html" }
          ] },
            { week: 14, title: "10강 Follow up ③ 알파코스·TEE·침례자 성경공부 / 11강 전도신학 요약(학기 전체 복습) / 12강 능력전도", date: "2026.12.03", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/evan/week14.html" }
          ] },
            { week: 15, title: "", date: "", files: [] }
          ]
        },

        ethic: {
          meta: {
            title: "기독교윤리",
            desc: "2026학년도 2학기 신규 편입 과목 — 학업계획서 확정 시 상세 내용 추가 예정."
          },
          weeks: [
            { week: 1, title: "오리엔테이션 — 수업 안내", date: "2026-09-04", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week01.html" }
          ] },
            { week: 2, title: "기독교윤리학이란 무엇인가", date: "2026.09.11", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week02.html" }
          ] },
            { week: 3, title: "십계명과 산상수훈의 윤리", date: "2026.09.18", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week03.html" }
          ] },
            { week: 4, title: "바울의 윤리와 공동서신의 윤리", date: "2026.09.25", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week04.html" }
          ] },
            { week: 5, title: "아우구스티누스의 윤리와 아퀴나스의 윤리", date: "2026.10.02", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week05.html" }
          ] },
            { week: 6, title: "루터의 윤리와 칼뱅의 윤리", date: "2026.10.05", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week06.html" }
          ] },
            { week: 7, title: "라인홀드 니버와 스탠리 하우어워스의 윤리", date: "2026.10.12", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week07.html" }
          ] },
            { week: 8, title: "", date: "", files: [] },
            { week: 9, title: "창조의 윤리와 타락의 윤리", date: "2026.10.30", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week09.html" }
          ] },
            { week: 10, title: "구속의 윤리와 완성의 윤리", date: "2026.11.06", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week10.html" }
          ] },
            { week: 11, title: "사랑의 윤리와 정의의 윤리", date: "2026.11.13", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week11.html" }
          ] },
            { week: 12, title: "환대의 윤리", date: "2026.11.20", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week12.html" }
          ] },
            { week: 13, title: "평화의 윤리와 용서의 윤리", date: "2026.11.23", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week13.html" }
          ] },
            { week: 14, title: "제21강 자유와 책임의 윤리", date: "2026.12.04", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/ethic/week14.html" }
          ] },
            { week: 15, title: "", date: "", files: [] }
          ]
        },

        prophet: {
          meta: {
            title: "예언문학",
            desc: "2026학년도 2학기 신규 편입 과목 — 학업계획서 확정 시 상세 내용 추가 예정."
          },
          weeks: [
            { week: 1, title: "소선지서 서론 — 명칭·구조·여호와의 날", date: "2026.09.03", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week01.html" }
          ] },
            { week: 2, title: "호세아서 — 배경·구조·석의·신학", date: "2026.09.08", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week02.html" },
            { type: "guide", label: "호세아서 참고서", href: "output/2026-2/prophet/guide_hosea.html" }
          ] },
            { week: 3, title: "제3강 요엘서의 구조와 신학", date: "2026.09.08", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week03.html" },
            { type: "guide", label: "요엘서 참고서", href: "output/2026-2/prophet/guide_joel.html" }
          ] },
            { week: 4, title: "제4강 아모스서의 서론·구조·주요 내용", date: "2026.09.18", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week04.html" },
            { type: "guide", label: "아모스서 참고서", href: "output/2026-2/prophet/guide_amos.html" }
          ] },
            { week: 5, title: "제5강 오바댜서의 구조와 신학 (아모스 신학 마무리 포함)", date: "2026.09.24", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week05.html" },
            { type: "guide", label: "오바댜서 참고서", href: "output/2026-2/prophet/guide_obadiah.html" }
          ] },
            { week: 6, title: "요나서의 구조, 신학, 메시지", date: "2026.10.02", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week06.html" },
            { type: "guide", label: "요나서 참고서", href: "output/2026-2/prophet/guide_jonah.html" }
          ] },
            { week: 7, title: "제7강 미가서의 구조, 신학, 메시지", date: "2026.10.08", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week07.html" }
          ] },
            { week: 8, title: "", date: "", files: [] },
            { week: 9, title: "제9강 나훔서의 구조, 신학, 메시지", date: "2026.11.03", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week09.html" }
          ] },
            { week: 10, title: "제10강 하박국서의 구조, 신학, 메시지", date: "2026.11.03", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week10.html" }
          ] },
            { week: 11, title: "제11강 스바냐서의 구조, 신학, 메시지", date: "2026.11.12", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week11.html" }
          ] },
            { week: 12, title: "제12강 학개서의 구조, 신학, 메시지", date: "2026.11.19", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week12.html" }
          ] },
            { week: 13, title: "제12과 스가랴서 — 성전 재건에서 하나님 나라의 완성으로", date: "2026.11.23", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week13.html" }
          ] },
            { week: 14, title: "제13과 말라기 — 언약에 신실하고 여호와의 날을 준비하라", date: "2026.12.01", files: [
            { type: "notes", label: "강의노트", href: "output/2026-2/prophet/week14.html" }
          ] },
            { week: 15, title: "", date: "", files: [] }
          ]
        }

      }
    },

    // ════════════════════════════════════════════════════════
    // 2026학년도 겨울 계절학기 (히브리어 1 사전학습 — 첫 자료 리뷰 통과 시 공개)
    // ════════════════════════════════════════════════════════
    {
      id: "2026-winter",
      label: "2026학년도 겨울 계절학기",
      term: "2026 Winter",
      active: true,
      courses: {

        hebrew1: {
          meta: {
            title: "히브리어 1", eng: "Biblical Hebrew I", acc: "ah",
            desc: "성서 히브리어 기초 — 글자·모음·쉐바·음절을 익히는 사전학습 자료와 단어 자료(직접 정리한 설명·표·암기법)."
          },
          tools: [
            {
              name: "1과 핵심 정리 · 철자와 발음",
              icon: "📘",
              desc: "자음 23 · 점 3 · 모음 15 · 읽기 · 쉐바 2 · 약자음 6",
              href: "output/2026-winter/hebrew1/hebrew1-lesson-01.html",
              isNew: true
            },
            {
              name: "2과 핵심 정리 · 음절",
              icon: "📘",
              desc: "음절 법칙 7 · 법칙을 읽는 말 · 음절 나누기 · 악센트 부호",
              href: "output/2026-winter/hebrew1/hebrew1-lesson-02.html",
              isNew: true
            },
            {
              name: "2과 음절 나누기 풀이 · 과제 6",
              icon: "🧩",
              desc: "32개 단어 음절 나누기(법칙 이름·이유) · 명사 15개 분석",
              href: "output/2026-winter/hebrew1/hebrew1-syllables-02.html",
              isNew: true
            },
            {
              name: "3과 핵심 정리 · 명사의 성·수·상태",
              icon: "📘",
              desc: "어근·성·수·상태 · 마침형 10 · 절대·연계 구별 · 접두사·약자음 · 인칭 대명사",
              href: "output/2026-winter/hebrew1/hebrew1-lesson-03.html",
              isNew: true
            },
            {
              name: "4과 핵심 정리 · 그 밖의 명사",
              icon: "📘",
              desc: "사라진 어근 찾기 · 쌍자음 R2=R3 · 세골 · R2 = ו‎/‎י · R3와 불규칙",
              href: "output/2026-winter/hebrew1/hebrew1-lesson-04.html",
              isNew: true
            },
            {
              name: "5과 핵심 정리 · 전치사·접속사·관사·의문사·직접 목적어",
              icon: "📘",
              desc: "따로 쓰는 전치사 · 비분리 전치사·접속사 ו · 관사 הַ · בְּ כְּ לְ + 관사 · 한정·אֵת·의문 הֲ",
              href: "output/2026-winter/hebrew1/hebrew1-lesson-05.html",
              isNew: true
            },
            {
              name: "히브리어 글자 게임",
              icon: "🔤",
              desc: "22개 글자·어절형·헷갈리는 쌍 연습 — 직접 정리한 설명과 암기법 (진행은 이 브라우저에 저장)",
              href: "output/2026-winter/hebrew1/hebrew1-letter-game.html",
              isNew: true
            },
            {
              name: "히브리어 글자 쓰는 법",
              icon: "✏️",
              desc: "자음·어절형·모음 기호를 손으로 쓰는 법 — 획 순서 그림과 헷갈리는 글자 비교 (A4 인쇄 가능)",
              href: "output/2026-winter/hebrew1/hebrew1-letters-write.html",
              isNew: true
            },
            {
              name: "1과 단어 쓰기 용지",
              icon: "✍️",
              desc: "1과 단어 24개를 보고 히브리어·발음·뜻을 손으로 옮겨 쓰는 A4 인쇄용 연습지",
              href: "output/2026-winter/hebrew1/hebrew1-write-01.html",
              isNew: true
            },
            {
              name: "3과 단어 쓰기 용지",
              icon: "✍️",
              desc: "3과 단어 16개를 보고 히브리어·발음·뜻을 손으로 옮겨 쓰는 A4 인쇄용 연습지",
              href: "output/2026-winter/hebrew1/hebrew1-write-03.html",
              isNew: true
            },
            {
              name: "중간고사 단어 외우기",
              icon: "🎯",
              desc: "1~5과 단어 108개 · 과별 연습 · 전체 연습",
              href: "output/2026-winter/hebrew1/hebrew1-midterm-words.html",
              isNew: true
            },
            {
              name: "1·2·3·5과 단어 암기",
              icon: "🗂️",
              desc: "1·2·3·5과 단어 87개 카드 · 날짜별 계획 · 묶음 · 자가 시험 (진행은 이 브라우저에 저장)",
              href: "output/2026-winter/hebrew1/hebrew1-words.html",
              isNew: true
            },
            {
              name: "사전학습 1 · 모음 부호 8개와 쉐바",
              icon: "🔡",
              desc: "모음 부호 8개와 쉐바의 모양·소리를 익히는 사전학습",
              href: "output/2026-winter/hebrew1/hebrew1-pre-01-vowels.html",
              isNew: true
            },
            {
              name: "사전학습 2 · 점 세 가지 · 쉐바 4규칙",
              icon: "🔹",
              desc: "점 세 가지, 쉐바 4규칙, 모음문자 정리",
              href: "output/2026-winter/hebrew1/hebrew1-pre-02-dagesh-shewa.html",
              isNew: true
            },
            {
              name: "사전학습 3 · 음절 나누기",
              icon: "🧩",
              desc: "낱말을 음절로 나누는 연습",
              href: "output/2026-winter/hebrew1/hebrew1-pre-03-syllables.html",
              isNew: true
            },
            {
              name: "사전학습 4 · 인칭대명사 10개와 용어",
              icon: "🌱",
              desc: "인칭대명사 10개와 기본 용어 정리",
              href: "output/2026-winter/hebrew1/hebrew1-pre-04-pronouns-roots.html",
              isNew: true
            },
            {
              name: "사전학습 5 · 읽기 연습",
              icon: "📖",
              desc: "모음점 찍힌 낱말을 쉬운 것에서 어려운 것 순서로 읽는 연습 — 읽는 순서와 암기법",
              href: "output/2026-winter/hebrew1/hebrew1-pre-05-reading.html",
              isNew: true
            },
            {
              name: "사전학습 6 · 준비 점검",
              icon: "✅",
              desc: "글자·모음 부호·쉐바·낱말 읽기·음절 나누기로 1·2과 수업 들을 준비를 스스로 점검",
              href: "output/2026-winter/hebrew1/hebrew1-pre-06-check.html",
              isNew: true
            }
          ],
          weeks: []
        }

      }
    }

  ],

  // ── 관련 자료 (전역) ────────────────────────────────────────
  resources: [
    {
      label: "헬라어 학습",
      items: [
        {
          icon: "📘", name: "Bible Hub — 원어 사전",
          desc: "Strong's 번호 기반 헬라어·히브리어 사전",
          href: "https://biblehub.com/lexicon/",
          tag: "greek", tagLabel: "헬라어"
        },
        {
          icon: "📗", name: "Blue Letter Bible",
          desc: "원문 대조, 주석, 어휘 분석 통합 플랫폼",
          href: "https://www.blueletterbible.org",
          tag: "greek", tagLabel: "헬라어"
        },
      ]
    },
    {
      label: "성경 & 신학",
      items: [
        {
          icon: "🎯", name: "성경고사 문제은행",
          desc: "성경 문제집 3,107문항 — 권별 랜덤(창세기~계시록), 구약·신약 100문제 랜덤 시험",
          href: "output/bible-exam/index.html",
          tag: "bible", tagLabel: "성경"
        },
        {
          icon: "📖", name: "대한성서공회 성경",
          desc: "개역개정 · 새번역 온라인 열람",
          href: "https://www.bskorea.or.kr",
          tag: "bible", tagLabel: "성경"
        },
        {
          icon: "🏛️", name: "한국침례신학대학교",
          desc: "학교 공식 홈페이지",
          href: "https://www.kbtus.ac.kr",
          tag: "gen", tagLabel: "학교"
        },
      ]
    }
  ]
};
