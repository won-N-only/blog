import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"
import type { ExplorerOptions, RecentNotesOptions } from "./.quartz/plugins"

type ExplorerNode = Parameters<NonNullable<ExplorerOptions["sortFn"]>>[0]
type RecentNotesPage = Parameters<NonNullable<RecentNotesOptions["filter"]>>[0]

ExternalPlugin.Explorer({
  title: "",
  // folders first; within files, higher number (newer post) first
  sortFn: (a: ExplorerNode, b: ExplorerNode) => {
    if (a.isFolder && !b.isFolder) return -1
    if (!a.isFolder && b.isFolder) return 1

    const nameA = a.slugSegment || a.displayName || ""
    const nameB = b.slugSegment || b.displayName || ""
    return nameB.localeCompare(nameA, undefined, { numeric: true, sensitivity: "base" })
  },
})

ExternalPlugin.RecentNotes({
  filter: (f: RecentNotesPage) => f.slug !== "404",
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
