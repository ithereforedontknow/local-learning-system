import { PageTitle } from '../components/ui'
import { SearchPanel } from '../components/Search'

/** The full-page search used on phones. */
export function SearchView() {
  return (
    <>
      <PageTitle>Search</PageTitle>
      <SearchPanel page onDone={() => undefined} />
    </>
  )
}
