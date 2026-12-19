import { useEffect, useState } from 'react'
import { Menu, Minimize2 } from 'lucide-react'
import { FocusTimer } from './components/FocusTimer'
import { Sidebar } from './components/Sidebar'
import { AppProvider, useApp } from './store/AppContext'
import { FocusProvider, useFocus } from './store/FocusContext'
import { Home } from './views/Home'
import { NotesView } from './views/NotesView'
import { Onboarding } from './views/Onboarding'
import { Placement } from './views/Placement'
import { Review } from './views/Review'
import { Settings } from './views/Settings'
import { SubjectView } from './views/SubjectView'
import { TopicView } from './views/TopicView'

function viewKey(v: ReturnType<typeof useApp>['view']): string {
  switch (v.name) {
    case 'subject':
      return `subject:${v.id}`
    case 'topic':
      return `topic:${v.topicId}`
    case 'placement':
      return `placement:${v.subjectId}`
    default:
      return v.name
  }
}

function Shell() {
  const { state, ready, view } = useApp()
  const { focusMode, setFocusMode } = useFocus()
  const [menu, setMenu] = useState(false)
  const key = viewKey(view)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [key])

  if (!ready) return null
  if (!state.profile) return <Onboarding />

  const width = state.prefs.width === 'wide' ? 'max-w-4xl' : 'max-w-2xl'

  return (
    <div className="flex min-h-screen">
      {!focusMode && <Sidebar open={menu} onClose={() => setMenu(false)} />}
      <main className="min-w-0 flex-1">
        {!focusMode && (
          <div className="sticky top-0 z-20 flex items-center gap-2 border-b border-line bg-paper/90 px-4 py-2 backdrop-blur md:hidden">
            <button className="cursor-pointer rounded-md p-1.5 hover:bg-hover" onClick={() => setMenu(true)} aria-label="Open menu">
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-head text-sm font-bold">Lumen</span>
          </div>
        )}
        {focusMode && (
          <button
            onClick={() => setFocusMode(false)}
            className="fixed right-4 top-4 z-30 inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-paper px-3 py-1.5 text-sm animate-fade-in hover:bg-hover"
          >
            <Minimize2 className="h-4 w-4" /> Leave focus mode
          </button>
        )}
        <div key={key} className={`mx-auto ${width} animate-fade-up px-5 py-10 md:px-10 md:py-14`}>
          {view.name === 'home' && <Home />}
          {view.name === 'subject' && <SubjectView subjectId={view.id} />}
          {view.name === 'topic' && <TopicView subjectId={view.subjectId} topicId={view.topicId} />}
          {view.name === 'placement' && <Placement subjectId={view.subjectId} />}
          {view.name === 'review' && <Review />}
          {view.name === 'notes' && <NotesView />}
          {view.name === 'settings' && <Settings />}
        </div>
      </main>
      <FocusTimer />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <FocusProvider>
        <Shell />
      </FocusProvider>
    </AppProvider>
  )
}
