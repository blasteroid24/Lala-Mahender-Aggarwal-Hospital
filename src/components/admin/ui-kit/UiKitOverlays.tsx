'use client'

import { useState } from 'react'
import { History, Info, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { ConfirmDialog } from '@/components/admin/ConfirmDialog'
import { SectionCard } from '@/components/admin/SectionCard'
import { UI_COPY } from '@/constants/admin/ui'
import { UI_KIT_COPY } from '@/constants/admin/ui-kit'

/** Dialog, sheet, confirm, tooltip and toast triggers. */
export function UiKitOverlays() {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  return (
    <SectionCard title={UI_KIT_COPY.overlays}>
      <div className="flex flex-wrap gap-2">
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>{UI_KIT_COPY.openDialog}</DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{UI_KIT_COPY.dialogTitle}</DialogTitle>
              <DialogDescription>{UI_KIT_COPY.dialogDescription}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <DialogClose render={<Button variant="outline" />}>{UI_COPY.cancel}</DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <Sheet>
          <SheetTrigger render={<Button variant="outline" />}>
            <History aria-hidden /> {UI_KIT_COPY.openSheet}
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>{UI_KIT_COPY.sheetTitle}</SheetTitle>
              <SheetDescription>{UI_KIT_COPY.sheetDescription}</SheetDescription>
            </SheetHeader>
          </SheetContent>
        </Sheet>
        <Button variant="destructive" onClick={() => setIsConfirmOpen(true)}>
          <Trash2 aria-hidden /> {UI_KIT_COPY.openConfirm}
        </Button>
        <Tooltip>
          <TooltipTrigger render={<Button variant="ghost" />}>
            <Info aria-hidden /> {UI_KIT_COPY.tooltipTrigger}
          </TooltipTrigger>
          <TooltipContent>{UI_KIT_COPY.tooltip}</TooltipContent>
        </Tooltip>
        <Button
          variant="secondary"
          onClick={() => toast.success(UI_KIT_COPY.toastTitle, { description: UI_KIT_COPY.toastDescription })}
        >
          {UI_KIT_COPY.toast}
        </Button>
      </div>
      <ConfirmDialog
        open={isConfirmOpen}
        onOpenChange={setIsConfirmOpen}
        title={UI_KIT_COPY.confirmTitle}
        description={UI_KIT_COPY.confirmDescription}
        confirmLabel={UI_KIT_COPY.danger}
        onConfirm={() => toast.success(UI_KIT_COPY.toastTitle)}
      />
    </SectionCard>
  )
}
