"use client"

import { type SVGProps } from 'react'
import { Root as Radio, Item } from '@radix-ui/react-radio-group'
import { CircleCheck, RotateCcw, Settings, Type, ALargeSmall } from 'lucide-react'
import { IconDir } from '@/assets/custom/icon-dir'
import { IconLayoutCompact } from '@/assets/custom/icon-layout-compact'
import { IconLayoutDefault } from '@/assets/custom/icon-layout-default'
import { IconLayoutFull } from '@/assets/custom/icon-layout-full'
import { IconSidebarFloating } from '@/assets/custom/icon-sidebar-floating'
import { IconSidebarInset } from '@/assets/custom/icon-sidebar-inset'
import { IconSidebarSidebar } from '@/assets/custom/icon-sidebar-sidebar'
import { IconThemeDark } from '@/assets/custom/icon-theme-dark'
import { IconThemeLight } from '@/assets/custom/icon-theme-light'
import { IconThemeSystem } from '@/assets/custom/icon-theme-system'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from '@/lib/utils'
import { useLayout } from '@/contexts/layout-context'
import { useTheme } from '@/components/providers/theme-provider'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useSidebar } from '@/components/ui/sidebar'
import { useI18n } from '@/components/providers/i18n-provider'

export function ConfigDrawer() {
  const { setOpen, open } = useSidebar()
  const { resetTheme, theme, setTheme, defaultTheme } = useTheme()
  const { resetLayout, defaultVariant, variant, setVariant, defaultCollapsible, collapsible, setCollapsible, settings, updateSettings } = useLayout()
  const { t } = useI18n()

  const handleReset = () => {
    setOpen(true)
    resetTheme()
    resetLayout()
    updateSettings({ direction: 'rtl' })
  }

  const SHEET_SIDE = settings.direction === 'ltr' ? 'right' : 'left'

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size='icon'
          variant='ghost'
          aria-label={t("settings.themeSettings")}
          aria-describedby='config-drawer-description'
          className='rounded-full'
        >
          <Settings aria-hidden='true' />
        </Button>
      </SheetTrigger>
      <SheetContent className='flex flex-col' side={SHEET_SIDE}>
        <SheetHeader className='pb-0 text-start'>
          <SheetTitle>{t("settings.themeSettings")}</SheetTitle>
          <SheetDescription id='config-drawer-description'>
            {t("settings.adjustAppearance")}
          </SheetDescription>
        </SheetHeader>
        <div className='no-scrollbar flex-1 overflow-y-auto px-4 py-4 space-y-6'>
           <ThemeConfig theme={theme} setTheme={setTheme} defaultTheme={defaultTheme} t={t} />
           <MainColorConfig settings={settings} updateSettings={updateSettings} t={t} />
           <RadiusConfig settings={settings} updateSettings={updateSettings} t={t} />

           <div className="grid grid-cols-2 gap-4">
             <FontSizeConfig settings={settings} updateSettings={updateSettings} t={t} />
             <FontTypeConfig settings={settings} updateSettings={updateSettings} t={t} />
           </div>

           <SidebarConfig variant={variant} setVariant={setVariant} defaultVariant={defaultVariant as any} t={t} />
           <LayoutConfig open={open} setOpen={setOpen} collapsible={collapsible} setCollapsible={setCollapsible} defaultCollapsible={defaultCollapsible as any} t={t} />
           <DirConfig settings={settings} updateSettings={updateSettings} t={t} />
        </div>
        <SheetFooter className='gap-2 sm:justify-start'>
          <Button
            variant='default'
            onClick={handleReset}
            aria-label={t("common.reset")}
            className="w-full"
          >
            {t("common.reset")}
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}

function SectionTitle({
  title,
  showReset = false,
  onReset,
  className,
}: {
  title: string
  showReset?: boolean
  onReset?: () => void
  className?: string
}) {
  return (
    <div
      className={cn(
        'mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground',
        className
      )}
    >
      {title}
      {showReset && onReset && (
        <Button
          size='icon'
          variant='secondary'
          className='size-4 rounded-full'
          onClick={onReset}
        >
          <RotateCcw className='size-3' />
        </Button>
      )}
    </div>
  )
}

function RadioGroupItem({
  item,
  children,
  className,
  value,
  isTheme = false,
}: {
  item: {
    value: string
    label: string
    icon: (props: SVGProps<SVGSVGElement>) => React.ReactElement
  }
  children?: React.ReactNode
  className?: string
  value?: string
  isTheme?: boolean
}) {
  return (
    <Item
      value={item.value}
      className={cn('group outline-none relative cursor-pointer', 'transition duration-200 ease-in', className)}
      aria-label={`Select ${item.label.toLowerCase()}`}
      aria-describedby={`${item.value}-description`}
    >
      <div
        className={cn(
          'relative rounded-[6px] ring-[1px] ring-border overflow-hidden',
          'group-data-[state=checked]:shadow-xl group-data-[state=checked]:ring-primary',
          'group-focus-visible:ring-2'
        )}
        role='img'
        aria-hidden='false'
        aria-label={`${item.label} option preview`}
      >
        <CircleCheck
          className={cn(
            'size-6 fill-primary stroke-white z-10',
            'group-data-[state=unchecked]:hidden',
            'absolute top-0 right-0 translate-x-1/2 -translate-y-1/2'
          )}
          aria-hidden='true'
        />
        <div className="aspect-[16/10] w-full bg-muted/20">
            <item.icon
            className={cn(
                "w-full h-full object-contain",
                !isTheme &&
                'fill-primary stroke-primary group-data-[state=unchecked]:fill-muted-foreground group-data-[state=unchecked]:stroke-muted-foreground'
            )}
            aria-hidden='true'
            />
        </div>
      </div>
      <div
        className='mt-1 text-xs font-medium text-center'
        id={`${item.value}-description`}
        aria-live='polite'
      >
        {item.label}
      </div>
    </Item>
  )
}

function ThemeConfig({ theme, setTheme, defaultTheme, t }: any) {
  return (
    <div>
      <SectionTitle
        title={t("settings.sections.theme")}
        showReset={theme !== defaultTheme}
        onReset={() => setTheme(defaultTheme)}
      />
      <Radio
        value={theme}
        onValueChange={setTheme}
        className='grid w-full grid-cols-3 gap-4'
        aria-label='Select theme preference'
        aria-describedby='theme-description'
      >
        {[
          {
            value: 'system',
            label: t("settings.theme.system"),
            icon: IconThemeSystem,
          },
          {
            value: 'light',
            label: t("settings.theme.light"),
            icon: IconThemeLight,
          },
          {
            value: 'dark',
            label: t("settings.theme.dark"),
            icon: IconThemeDark,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} isTheme />
        ))}
      </Radio>
    </div>
  )
}

function MainColorConfig({ settings, updateSettings, t }: any) {
  const colors = [
    { name: 'blue', label: 'Blue', bg: 'bg-blue-600' },
    { name: 'cyan', label: 'Cyan', bg: 'bg-cyan-600' },
    { name: 'purple', label: 'Purple', bg: 'bg-purple-600' },
    { name: 'violet', label: 'Violet', bg: 'bg-violet-600' },
    { name: 'green', label: 'Green', bg: 'bg-green-600' },
    { name: 'amber', label: 'Amber', bg: 'bg-amber-600' },
    { name: 'rose', label: 'Rose', bg: 'bg-rose-600' },
    { name: 'orange', label: 'Orange', bg: 'bg-orange-600' },
    { name: 'default', label: 'Default', bg: 'bg-zinc-600' },


  ]
  const defaultColor = 'blue'

  return (
    <div>
       <SectionTitle
        title={t("settings.sections.mainColor")}
        showReset={settings.themeColor !== defaultColor}
        onReset={() => updateSettings({ themeColor: defaultColor })}
      />
      <div className="flex items-center justify-center gap-2 overflow-x-auto py-2">
        {colors.map((color) => {
          const isActive = settings.themeColor === color.name
          return (
            <Button
              key={color.name}
              variant="outline"
              size="icon"
              onClick={() => updateSettings({ themeColor: color.name })}
              className={cn(
                "size-6 rounded-full overflow-hidden transition-all shrink-0",
                isActive && "ring-2 ring-primary ring-offset-2 border-primary"
              )}
            >
               <div className={cn("size-full", color.bg)} />
               <span className="sr-only">{color.label}</span>
            </Button>
          )
        })}
      </div>
    </div>
  )
}

function RadiusConfig({ settings, updateSettings, t }: any) {
  const radiuses = [0, 0.3, 0.5, 0.75, 1.0]
  const defaultRadius = 0.5

  return (
    <div>
       <SectionTitle
        title={t("settings.sections.radius")}
        showReset={settings.radius !== defaultRadius}
        onReset={() => updateSettings({ radius: defaultRadius })}
      />
      <div className="grid grid-cols-5 gap-2">
        {radiuses.map((radius) => {
          return (
            <Button
              key={radius}
              variant="outline"
              size="sm"
              onClick={() => updateSettings({ radius: radius })}
              className={cn(
                isActive(settings.radius, radius) && "border-primary ring-1 ring-primary"
              )}
            >
             {radius}
            </Button>
          )
        })}
      </div>
    </div>
  )
}


function FontSizeConfig({ settings, updateSettings, t }: any) {

  return (
    <div>
       <SectionTitle
        title={t("settings.sections.fontSize")}
      />
      <Select
        value={settings.fontSize.toString()}
        onValueChange={(val) => updateSettings({ fontSize: parseFloat(val) })}
      >
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Select size" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="0.75">Extra Small</SelectItem>
          <SelectItem value="0.875">Small</SelectItem>
          <SelectItem value="1">Medium (Default)</SelectItem>
          <SelectItem value="1.125">Large</SelectItem>
          <SelectItem value="1.25">Extra Large</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

function FontTypeConfig({ settings, updateSettings, t }: any) {
    return (
      <div>
         <SectionTitle
          title={t("settings.sections.fontType")}
        />
        <Select
          value={settings.fontType}
          onValueChange={(val) => updateSettings({ fontType: val })}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select font" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sans">Inter (Sans)</SelectItem>
            <SelectItem value="mono">JetBrains Mono</SelectItem>
            <SelectItem value="cairo">Cairo</SelectItem>
            <SelectItem value="cairo-play">Cairo Play</SelectItem>
            <SelectItem value="amiri">Amiri</SelectItem>
            <SelectItem value="noto-naskh">Noto Naskh Arabic</SelectItem>
            <SelectItem value="tajawal">Tajawal</SelectItem>
          </SelectContent>
        </Select>
      </div>
    )
}


function SidebarConfig({ variant, setVariant, defaultVariant, t }: any) {
  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title={t("settings.sections.sidebar")}
        showReset={defaultVariant !== variant}
        onReset={() => setVariant(defaultVariant)}
      />
      <Radio
        value={variant}
        onValueChange={setVariant}
        className='grid w-full grid-cols-3 gap-4'
        aria-label='Select sidebar style'
        aria-describedby='sidebar-description'
      >
        {[
          {
            value: 'inset',
            label: t("settings.sidebar.inset"),
            icon: IconSidebarInset,
          },
          {
            value: 'floating',
            label: t("settings.sidebar.floating"),
            icon: IconSidebarFloating,
          },
          {
            value: 'sidebar',
            label: t("settings.sidebar.sidebar"),
            icon: IconSidebarSidebar,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
    </div>
  )
}

function LayoutConfig({ open, setOpen, collapsible, setCollapsible, defaultCollapsible, t }: any) {

  const radioState = open ? 'default' : collapsible

  return (
    <div className='max-md:hidden'>
      <SectionTitle
        title={t("settings.sections.layout")}
        showReset={radioState !== 'default'}
        onReset={() => {
          setOpen(true)
          setCollapsible(defaultCollapsible)
        }}
      />
      <Radio
        value={radioState}
        onValueChange={(v) => {
          if (v === 'default') {
            setOpen(true)
            return
          }
          setOpen(false)
          setCollapsible(v as any)
        }}
        className='grid w-full grid-cols-3 gap-4'
        aria-label='Select layout style'
        aria-describedby='layout-description'
      >
        {[
          {
            value: 'default',
            label: t("settings.layout.default"),
            icon: IconLayoutDefault,
          },
          {
            value: 'icon',
            label: t("settings.layout.compact"),
            icon: IconLayoutCompact,
          },
          {
            value: 'offcanvas',
            label: t("settings.layout.fullLayout"),
            icon: IconLayoutFull,
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
    </div>
  )
}

function DirConfig({ settings, updateSettings, t }: any) {
    const defaultDir = 'rtl'
  return (
    <div>
      <SectionTitle
        title={t("settings.sections.direction")}
        showReset={defaultDir !== settings.direction}
        onReset={() => updateSettings({ direction: defaultDir })}
      />
      <Radio
        value={settings.direction}
        onValueChange={(val) => updateSettings({ direction: val as 'ltr' | 'rtl' })}
        className='grid w-full grid-cols-2 gap-4'
        aria-label='Select site direction'
        aria-describedby='direction-description'
      >
        {[
          {
            value: 'ltr',
            label: t("settings.direction.ltr"),
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir='ltr' {...props} />
            ),
          },
          {
            value: 'rtl',
            label: t("settings.direction.rtl"),
            icon: (props: SVGProps<SVGSVGElement>) => (
              <IconDir dir='rtl' {...props} />
            ),
          },
        ].map((item) => (
          <RadioGroupItem key={item.value} item={item} />
        ))}
      </Radio>
    </div>
  )
}

function isActive(value: any, target: any) {
    return value === target
}
