# Project memory

## Product intent & audience

- Personal planner/companion app for a girl/young woman; Spanish UI.
- Centralizes personal data: pendientes (tasks), calendario (events), hábitos (habits), metas (goals), and "Mi Esencia" (quiz/insight result).
- "Mi Asistente": chat-style personal assistant with bunny mascot Bony; answers from real saved data plus feminine tips.
- Onboarding via welcome screen where user enters their name; "session" is a local browser profile, not password-based auth.
- Configuración (Settings) section exists; includes "Cerrar sesión" option with confirmation.

## Brand personality & voice

- Warm, friendly, cute, feminine, encouraging.
- Assistant persona is a caring bunny (Bony); informal Spanish, supportive and playful.

## Visual design & UX direction

- Vite + React + Tailwind CSS; Lucide icons; `@/` import alias for `src/`.
- Polished, non-generic, production-worthy aesthetic.
- Chat UI for assistant: message bubbles, suggestion buttons, bunny character presence.
- Navigation via top Nav component across sections; views connected in App.
- Logout flow: confirmation dialog → returns to welcome screen.

## Decisions, constraints & rationale

- Assistant is rule-based keyword matching, not AI-connected; reads existing stored state for grounded responses.
- Logout implementation: placed in Configuración, confirmation required, returns to welcome screen without deleting user data.
- Rationale: app has no real auth; "session" is just a name-based local profile, so logout = return to onboarding while preserving all saved data.
- No extra UI/icon packages beyond template defaults (Tailwind, Lucide).

## Open questions & assumptions

- Assumption: user data persists locally (localStorage or similar) and is keyed/accessible regardless of session state.
- Open: whether to later integrate real AI for free conversation.
- Open: exact persistence mechanism and where "Mi Esencia" result is stored.
- Open: whether multi-user profiles are ever needed or if single local profile suffices.