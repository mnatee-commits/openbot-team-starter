# ค่าตั้งต้น: OpenBot Desktop 0.81.3 บน macOS

ที่มา: รายงานของเอเจนต์หัวหน้าทีมที่ทดสอบในแอปเมื่อ 6 ธ.ค. 2026 และเอกสาร OpenBot v0.85.0
ผู้เรียบเรียงสกิลไม่ได้ทดสอบซ้ำในแอป ค่าในตารางนี้จึงเป็นจุดเทียบ ไม่ใช่คำรับรองว่ารุ่นอื่นเหมือนกัน

## เครื่องมือ

| กลุ่ม | เครื่องมือ | สถานะใน 0.81.3 | คำสั่งที่พึ่ง |
|---|---|---|---|
| ค้นและอ่านเครื่องมือ | `tool_search` `tool_describe` | ใช้ได้ | ทุกคำสั่ง |
| ช่อง | `create_channel` `list_channels` | ใช้ได้ สร้างจากแชตส่วนตัวของหัวหน้าทีม | C2, C8 |
| โฟลเดอร์แถบข้าง | `create_section` `assign_agent_section` | ใช้ได้ สร้างได้ชั้นเดียว | C1 |
| เอเจนต์ | `read_agent` `update_profile` `update_agents` | ใช้ได้ | C1, C13 |
| ส่งงานเข้าช่อง | `send_to_channel` | ใช้ได้ ผลกลับมารอบถัดไป ผู้ส่งต้องจบรอบ | C11, C13 |
| ทำงานในช่อง | `channel_assign` `channel_transfer` `channel_result` `channel_reply` `channel_history` `channel_add_member` `channel_create_routine` | พบ ใช้ได้เฉพาะในงานของช่อง | C3 |
| สกิล | `create_skill` `revise_skill` `read_local_skill` `list_local_skills` `install_local_skill` | ใช้ได้ | C14 และการติดตั้งชุดเริ่มงาน |
| workflow | `list_workflows` `read_workflow` `edit_workflow` `run_workflow` `delete_workflow` `read_workflow_runs` | พบครบ ยังไม่ได้สร้างจริง | C6 |
| routine | `create_routine` `update_routine` `test_routine` `delete_routine` | มาจากเอกสาร ยังไม่ได้ทดสอบ | C4, C5 |
| MCP | `list_mcp_servers` | ใช้ได้ เห็น server ของทุกโครงการในเครื่อง | C13 |
| Computer Use | `computer_use.run_script` | ใช้ได้เมื่อเจ้าของเปิดให้ | สกิล openbot-plan-limits |
| เพิ่มโฟลเดอร์ให้เอเจนต์ | `add_agent_folders` | ไม่พบ | ไม่มีคำสั่งพึ่ง ถ้าพบในรุ่นใหม่ให้รายงาน |
| แดชบอร์ด | `dashboard` | ไม่พบ | C9 ใช้ทางแทนคือไฟล์ docs/STATUS.md |

## พฤติกรรมที่ชุดจัดตั้งพึ่ง

| เรื่อง | ที่พบใน 0.81.3 | ถ้าเปลี่ยน กระทบอะไร |
|---|---|---|
| ซ้อนโฟลเดอร์ในแถบข้าง | เอเจนต์ซ้อนไม่ได้ เจ้าของลากเอง | รายการสิ่งที่เจ้าของต้องทำเอง |
| ผูกโฟลเดอร์ให้ช่อง | เอเจนต์ทำไม่ได้ | รายการสิ่งที่เจ้าของต้องทำเอง |
| ระดับสิทธิ์ | เอเจนต์ตั้งได้เฉพาะ full เป็น workspace และปิด Computer Use เปิดกลับไม่ได้ | ด่าน 1 และกติกาก่อนลดสิทธิ์ |
| สกิลที่ลงทะเบียน | เข้าคลังของเครื่อง ติดตั้งให้ผู้สร้างตัวเดียว ลูกทีมต้องติดตั้งรายตัว | C14 |
| พาธของ `create_skill` และ `revise_skill` | ต้องสัมพัทธ์กับ workspace ของเอเจนต์ | การติดตั้งชุดเริ่มงาน |
| เครื่องมือ workflow และ channel | รับคำสั่งจากข้อความของเจ้าของในแชตส่วนตัวของเอเจนต์ | ที่ส่งของคำสั่งทุกข้อ |
| วง Plan limits | มีวงของ Claude (5 ชั่วโมงและรายสัปดาห์) ChatGPT (รายสัปดาห์) Grok กับ Cursor (วงรวม) ไม่มีวงของ Antigravity | C12 |
| งานพร้อมกันในช่อง | เอกสารระบุ 2 งานต่อช่อง และ 4 thread ต่อเอเจนต์ ยังไม่ได้วัด | จำนวนลูกทีมที่เปิดพร้อมกัน |
