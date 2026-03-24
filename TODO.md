# TaskDetail.js Layout Redesign TODO

## Plan Breakdown (Approved by user)

**Overall Goal**: Implement two-column responsive structure (left sidebar actions, right main details/map) in src/pages/TaskDetail.js.

## Steps:
- [x] **Step 1**: Create new src/components/TaskDetailSidebar/TaskDetailSidebar.js - Sidebar with offer button, quick apply form (budget input, message, submit stub), stats placeholders. ✅
- [x] **Step 2**: Update src/pages/TaskDetail.js structure:
  | Extract TaskDetails logic to hero section (title, poster, metadata grid).
  | Add Grid: left=3 sidebar, right=9 main (hero → description → map).
  | Add bottom similar tasks teaser. ✅
- [x] **Step 3**: Add responsive CSS (sx props or module.css): Mobile stack sidebar below. ✅ (Grid xs=12 md=3/9, sticky sidebar)
- [ ] **Step 4**: Enhance details: Poster avatar, expandable description, parse location for map.
- [ ] **Step 5**: Stub offer functionality (console.log or axios POST /api/tasks/${id}/offers/).
- [ ] **Step 6**: Test responsive layout, routing, fetch. Update TODO-UI-Redesign.md.
- [ ] **Step 7**: Complete & attempt_completion.

**Progress**: Steps 1-3 completed. `npm start` running (localhost:3000). Test /tasks/[id]: New dashboard layout live. Sidebar sticky desktop/mobile stack. Hero polished."

