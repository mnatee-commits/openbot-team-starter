# แหล่งความรู้และ repo ที่ควรรู้จัก (ตรวจลิงก์เมื่อ 6 ธ.ค. 2026)

เปิดตรวจทุกลิงก์เมื่อ 6 ธ.ค. 2026 จำนวนดาวเป็นค่าที่เห็นบนหน้าเว็บวันนั้น

### ต้นทางของ OpenBot
| ลิงก์ | เกี่ยวกับอะไร | ใช้เมื่อ |
|---|---|---|
| https://github.com/nightly-labs/openbot | ซอร์สและเอกสารของ OpenBot (PolyForm Noncommercial, 14.6k ดาว) โฟลเดอร์ `docs/architecture/` อธิบาย channel เอเจนต์ ผู้ให้บริการ สกิล | ตรวจข้อเท็จจริงในคู่มือนี้ซ้ำ |
| `docs/TROUBLESHOOTING.md`, `docs/messaging.md`, `docs/webhooks.md`, `docs/automation.md`, `PRIVACY.md` ใน repo เดียวกัน | แก้ปัญหา เชื่อมแชตภายนอก webhook งานอัตโนมัติ ความเป็นส่วนตัว | อ่านก่อนเปิดใช้เรื่องนั้น |

### สกิลและไฟล์กติกา
| ลิงก์ | เกี่ยวกับอะไร |
|---|---|
| https://agentskills.io/specification | ข้อกำหนดรูปแบบ `SKILL.md` ที่หลายเครื่องมือใช้ร่วมกัน |
| https://github.com/agentskills/agentskills | repo ของข้อกำหนด Agent Skills (Apache-2.0) ติดตามการเปลี่ยนแปลง |
| https://github.com/anthropics/skills | ตัวอย่างสกิลของ Anthropic ใช้ดูแบบการเขียน |
| https://code.claude.com/docs/en/skills | วิธีที่ Claude Code โหลดและเรียกสกิล |
| https://agents.md/ และ https://github.com/agentsmd/agents.md | รูปแบบ AGENTS.md ไฟล์กติกากลางที่หลายเอเจนต์อ่าน (MIT) |
| https://github.com/obra/superpowers | ชุดสกิลวินัยการพัฒนา เช่น เขียนเทสต์ก่อน วางแผนก่อนลงมือ (MIT) |
| https://github.com/github/spec-kit | เครื่องมือเขียนสเปกก่อนเขียนโค้ด (MIT) เข้ากับด่าน 5 |
| https://github.com/VoltAgent/awesome-agent-skills | รายการสกิลที่ใช้ข้ามค่ายได้ (MIT) |
| https://github.com/hesreallyhim/awesome-claude-code | รายการเครื่องมือและแนวทางรอบ Claude Code |
| https://github.com/ComposioHQ/awesome-claude-skills | รายการสกิลสำหรับ Claude (Apache-2.0) |

สกิลจากรายการภายนอกเป็นโค้ดและคำสั่งของคนอื่น อ่านทั้งโฟลเดอร์ก่อนติดตั้งทุกครั้ง

### โปรแกรมของแต่ละค่ายและการทำงานหลายเอเจนต์
| ลิงก์ | เกี่ยวกับอะไร |
|---|---|
| https://code.claude.com/docs/en/sub-agents | เอเจนต์ย่อยของ Claude Code การแยกบริบทและการมอบงาน |
| https://code.claude.com/docs/en/agent-teams | การประสานหลาย session ของ Claude Code |
| https://code.claude.com/docs/en/memory | CLAUDE.md และความจำของ Claude Code |
| https://code.claude.com/docs/en/costs | การติดตามค่าใช้จ่ายและการใช้งาน |
| https://code.claude.com/docs/en/best-practices | แนวปฏิบัติของ Claude Code |
| https://github.com/openai/codex | Codex ตัวเอเจนต์เขียนโค้ดของ OpenAI (Apache-2.0) |
| https://developers.openai.com/codex/app-server | โปรโตคอลที่แอปเดสก์ท็อปใช้ฝัง Codex (thread รอบแชต การอนุมัติ) |
| https://github.com/google-gemini/gemini-cli | Gemini CLI (Apache-2.0) README ระบุว่าการใช้ฟรีรายบุคคลย้ายไป Antigravity CLI |
| https://www.anthropic.com/research/building-effective-agents | บทความหลักการออกแบบเอเจนต์ |
| https://www.anthropic.com/research/multi-agent-research-system | บทเรียนจากระบบหลายเอเจนต์ การแบ่งงานและต้นทุน |

### โปรโตคอลและเครื่องมือพื้นฐาน
| ลิงก์ | เกี่ยวกับอะไร |
|---|---|
| https://modelcontextprotocol.io/specification/latest | ข้อกำหนด MCP และคำแนะนำด้านความปลอดภัยของตัวเชื่อมเครื่องมือ |
| https://github.com/modelcontextprotocol/servers | ตัวอย่าง MCP server |
| https://agentclientprotocol.com/ | ACP โปรโตคอลที่แอปใช้คุยกับเอเจนต์เขียนโค้ดหลายค่าย OpenBot ใช้ต่อหลายค่าย |
| https://github.com/trycua/cua | ต้นทางของ cua-driver ที่ Computer Use ใช้ (MIT) |
| https://git-scm.com/docs/git-worktree | คู่มือ git worktree ฐานของกติกาหนึ่งใบงานหนึ่ง worktree |
| https://github.com/gitleaks/gitleaks | ตัวตรวจความลับใน repo (MIT) README ระบุว่าผู้ดูแลกำลังย้ายไป Betterleaks |

### บริหารงาน โควตา และการส่งต่อในทีมหลายเอเจนต์
ทุกแถวในหมวดนี้อ่านโดยเอเจนต์ย่อยเมื่อ 6 ธ.ค. 2026 ผู้เรียบเรียงไม่ได้เปิดตรวจซ้ำทุกหน้า ตัวเลขในคู่มือที่อ้างแหล่งเหล่านี้ให้ตรวจกับหน้าต้นทางก่อนนำไปอ้างต่อ

| ลิงก์ | เกี่ยวกับอะไร | ใช้เมื่อ |
|---|---|---|
| https://www.anthropic.com/engineering/multi-agent-research-system | Anthropic เล่าระบบวิจัยหลายเอเจนต์: ต้นทุนโทเค็นราว 15 เท่าของแชต ลูกทีมส่งผลกลับเป็นไฟล์กับสรุปสั้น | ออกแบบการแตกงานและการส่งผลกลับ |
| https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents | งานยาวข้ามหลายรอบบริบท: ไฟล์ความคืบหน้า commit เป็นระยะ และขั้นตอนเริ่มรอบใหม่ | เขียนไฟล์ความคืบหน้าและขั้นตอนกลับมาทำต่อ |
| https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | การจัดบริบท: จดบันทึกนอกบริบท ย่อบริบท และใช้เอเจนต์ย่อย | ตัดสินว่าอะไรอยู่ในไฟล์ อะไรอยู่ในแชต |
| https://www.anthropic.com/engineering/building-effective-agents | รูปแบบพื้นฐานของระบบเอเจนต์ และคำแนะนำให้เริ่มจากแบบง่ายที่สุด | ตัดสินว่าต้องใช้หลายเอเจนต์หรือไม่ |
| https://code.claude.com/docs/en/costs | ค่าใช้จ่ายและการลดโทเค็นใน Claude Code รวมถึง agent teams ราว 7 เท่า | เขียนกติกาโควตา |
| https://code.claude.com/docs/en/agent-teams | agent teams ของ Claude Code: แบ่งไฟล์ไม่ให้ซ้ำกัน ขนาดทีม และงานที่ไม่ควรทำขนาน | กติกาห้ามไฟล์ซ้ำระหว่างใบงาน |
| https://code.claude.com/docs/en/sub-agents | เอเจนต์ย่อยของ Claude Code บริบทแยก ส่งกลับเฉพาะสรุป | ออกแบบการส่งผลกลับ |
| https://code.claude.com/docs/en/statusline | statusline ของ Claude Code มีช่อง rate_limits รอบ 5 ชั่วโมงและ 7 วัน | ทางอ่านโควตาเสริม ยังไม่ได้ทดสอบใน OpenBot |
| https://code.claude.com/docs/en/best-practices | แนวปฏิบัติของ Claude Code: ให้วิธีตรวจผลแก่เอเจนต์ ผู้ตรวจบริบทใหม่ ตรวจความถูกต้องไม่ใช่รสนิยม | กติกาของผู้ตรวจ |
| https://cognition.ai/blog/dont-build-multi-agents | ข้อโต้แย้งต่อระบบหลายเอเจนต์: เอเจนต์ที่ไม่เห็นการตัดสินใจของกันจะทำงานขัดกัน | เหตุผลของไฟล์ DECISIONS.md และงานที่ไม่ควรแตก |
| https://simonwillison.net/2025/Oct/5/parallel-coding-agents/ | ประสบการณ์ใช้เอเจนต์เขียนโค้ดขนานกัน คอขวดคือการตรวจของคน | เพดานใบงานที่รอเจ้าของอนุมัติ |
| https://arxiv.org/abs/2503.13657 | งานวิจัย MAST จำแนกสาเหตุที่ระบบหลายเอเจนต์ล้มเหลว | เหตุผลของการตรวจตามเป้าหมายแบบผู้ใช้จริง |
| https://openai.com/business/learn/how-openai-uses-codex/ | วิธีที่ทีมใน OpenAI ใช้ Codex รวมถึงขนาดงานที่เหมาะ | เพดานขนาดใบงาน |
| https://news.ycombinator.com/item?id=47218318 | กระทู้ Hacker News เรื่องโทเค็นที่เสียไปกับสเปกไม่ครบ (ตัวเลขจากผู้เขียนกระทู้ ไม่ใช่งานวิจัย) | เหตุผลของการทำขอบเขตให้นิ่งก่อนแตกงาน |
| https://github.com/github/spec-kit | เครื่องมือเขียนสเปกก่อนเขียนโค้ด มีเครื่องหมาย [P] สำหรับงานที่ทำขนานได้ และรายการไฟล์ต่องาน (MIT) | แบบใบงานและการแตกงาน |
| https://github.com/smtg-ai/claude-squad | ตัวจัดการหลายเอเจนต์ในเทอร์มินัล แยก worktree ต่องาน | เทียบวิธีแยกงานด้วย worktree |
| https://github.com/ryoppippi/ccusage | เครื่องมือนับการใช้โทเค็นจากบันทึกในเครื่อง (ย้ายไป ccusage/ccusage) ตัวเลขเป็นค่าประมาณ | ดูแนวโน้มการใช้ ไม่ใช้แทนโควตาจริง |
| https://github.com/eyaltoledano/claude-task-master | ระบบแตกงานและติดตามงานสำหรับเอเจนต์เขียนโค้ด | เทียบรูปแบบรายการงาน |
| https://github.com/bmad-code-org/BMAD-METHOD | วิธีทำงานแบบแบ่งบทบาทเอเจนต์ (อ่านระดับ README เท่านั้น) | เทียบการแบ่งบทบาท |

### ของเราเอง
- ชุดจัดตั้งทีมตัวอย่างสองชุด (ระบบโรงพยาบาลจำลอง และแอปสแกน) อยู่ใน `assets/example-kits/` ของสกิล `openbot-team-setup` เป็นตัวอย่างเต็มของบทที่ 5–7
- ชุดเริ่มงานของหัวหน้าห้อง `openbot-lead-pack.zip` สร้างด้วย `scripts/build_lead_pack.py` ของสกิลเดียวกัน
| https://github.com/obra/superpowers | ชุดสกิลวิธีทำงานของเอเจนต์เขียนโค้ด สกิล brainstorming (ถามให้รู้ว่าเจ้าของต้องการอะไรและทำไมก่อนสร้าง) เป็นต้นแบบหนึ่งของด่าน 0 ตีกรอบงาน อ่านไฟล์ SKILL.md ของ brainstorming เมื่อ 6 ธ.ค. 2026 |
