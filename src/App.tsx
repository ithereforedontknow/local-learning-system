import { useEffect } from 'react'
import { Dock } from './components/Dock'
import { Floaters } from './components/Floaters'
import { Search } from './components/Search'
import { Sidebar } from './components/Sidebar'
import { AppProvider, useApp } from './store/AppContext'
import { FocusProvider, useFocus } from './store/FocusContext'
import { TutorProvider } from './store/TutorContext'
import { Home } from './views/Home'
import { Mistakes } from './views/Mistakes'
import { Today } from './views/Today'
import { NotesView } from './views/NotesView'
import { Library } from './views/Library'
import { DocView } from './views/DocView'
import { SearchView } from './views/SearchView'
import { SetView } from './views/SetView'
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
  const { focusMode } = useFocus()
  const key = viewKey(view)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [key])

  if (!ready) return null
  if (!state.profile) return <Onboarding />

  const width = state.prefs.width === 'wide' ? 'max-w-4xl' : 'max-w-2xl'

  return (
    <div className="flex min-h-dvh">
      {!focusMode && <Sidebar />}
      <main className="min-w-0 flex-1">
        <div key={key} className={`mx-auto ${width} animate-fade-up px-5 pb-32 pt-10 md:px-10 md:py-14`}>
          {view.name === 'home' && <Home />}
          {view.name === 'subject' && <SubjectView subjectId={view.id} />}
          {view.name === 'topic' && <TopicView subjectId={view.subjectId} topicId={view.topicId} />}
          {view.name === 'placement' && <Placement subjectId={view.subjectId} />}
          {view.name === 'review' && <Review />}
          {view.name === 'notes' && <NotesView />}
          {view.name === 'mistakes' && <Mistakes />}
          {view.name === 'today' && <Today />}
          {view.name === 'library' && <Library />}
          {view.name === 'doc' && <DocView key={view.id} id={view.id} />}
          {view.name === 'set' && <SetView key={view.id} id={view.id} />}
          {view.name === 'search' && <SearchView />}
          {view.name === 'settings' && <Settings />}
        </div>
      </main>
      {!focusMode && <Dock />}
      <Floaters />
      <Search />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <FocusProvider>
        <TutorProvider>
          <Shell />
        </TutorProvider>
      </FocusProvider>
    </AppProvider>
  )
}
