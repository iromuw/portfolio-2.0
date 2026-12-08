import type { RawFolderNode } from '@/sections/about/types'
import { vbreathe } from './vbreathe'
import { tpi } from './tpi'
import { acf } from './acf'

export const experience: RawFolderNode = {
  type: 'folder',
  iconColor: 'bg-amber-400',
  children: { vbreathe, acf, tpi },
}
