// Ejemplos vivos de cada componente del catálogo, hechos con src/components (datos de ejemplo).
import type { ReactNode } from "react";
import {
  Accordion, AccordionItem, Alert, Avatar, AvatarGroup, Badge, Button, ButtonGroup, Calendar, Card, CardBody,
  CardFooter, CardHeader, Carousel, Checkbox, CheckboxGroup, Chip, Code, Divider, Input, InputOtp, Kbd, Link,
  NumberInput, Progress, Radio, RadioGroup, Select, SelectItem, showToast, Slider, Spinner, Switch, Tab, Table,
  TableBody, TableCell, TableColumn, TableHeader, TableRow, Tabs, Tooltip, User,
} from "@ds/components";

const COLORS = ["default", "primary", "secondary", "success", "warning", "danger"] as const;
const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-ds-3">{children}</div>;

export const PREVIEWS: Record<string, () => JSX.Element> = {
  button: () => (
    <div className="flex flex-col gap-ds-3">
      <Row>{COLORS.map((c) => <Button key={c} color={c}>{c}</Button>)}</Row>
      <Row>{(["solid", "bordered", "light", "flat", "faded", "shadow", "ghost"] as const).map((v) => <Button key={v} variant={v} color="primary">{v}</Button>)}</Row>
      <Row><Button size="sm" color="primary">sm</Button><Button size="md" color="primary">md</Button><Button size="lg" color="primary">lg</Button><Button color="primary" isLoading>Guardando</Button><Button isDisabled>Deshabilitado</Button></Row>
    </div>
  ),
  link: () => <Row><Link href="#/docs/components/link.md">Ver términos y condiciones</Link><Link href="https://www.heroui.com" isExternal showAnchorIcon color="secondary">Sitio externo</Link></Row>,
  input: () => (
    <div className="grid gap-ds-4 sm:grid-cols-2">
      {(["flat", "faded", "bordered", "underlined"] as const).map((v) => <Input key={v} variant={v} label="Correo electrónico" placeholder="nombre@ejemplo.com" description={`variant=${v}`} />)}
      <Input variant="bordered" label="Correo electrónico" isInvalid errorMessage="Escribe un correo válido, por ejemplo nombre@ejemplo.com." defaultValue="ana@" />
      <Input variant="bordered" label="Documento" isRequired />
    </div>
  ),
  "number-input": () => <div className="max-w-xs"><NumberInput label="Puntos a canjear" minValue={1} step={100} defaultValue={500} variant="bordered" /></div>,
  select: () => (
    <div className="max-w-xs">
      <Select label="Ciudad" variant="bordered" placeholder="Elige una ciudad">
        {["Quito", "Guayaquil", "Cuenca", "Ambato", "Loja", "Manta"].map((c) => <SelectItem key={c}>{c}</SelectItem>)}
      </Select>
    </div>
  ),
  checkbox: () => <Row>{COLORS.map((c) => <Checkbox key={c} color={c} defaultSelected>{c}</Checkbox>)}<Checkbox isIndeterminate>Parcial</Checkbox><Checkbox isDisabled>Deshabilitada</Checkbox></Row>,
  radio: () => (
    <RadioGroup label="Tipo de documento" orientation="horizontal" color="primary" defaultValue="cedula">
      <Radio value="cedula">Cédula</Radio><Radio value="pasaporte">Pasaporte</Radio><Radio value="ruc">RUC</Radio>
    </RadioGroup>
  ),
  switch: () => <Row>{COLORS.map((c) => <Switch key={c} color={c} defaultSelected size="sm">{c}</Switch>)}</Row>,
  avatar: () => <Row>{COLORS.map((c, i) => <Avatar key={c} name={["Ana Pérez", "Luis Mora", "Sofía Ruiz", "Pablo León", "Eva Gil", "Juan Paz"][i]} color={c} />)}<Avatar name="Ana Pérez" size="lg" radius="md" /></Row>,
  badge: () => <Row>{COLORS.map((c) => <Badge key={c} content="5" color={c}><Avatar name="AP" radius="md" /></Badge>)}</Row>,
  chip: () => (
    <div className="flex flex-col gap-ds-3">
      <Row>{COLORS.map((c) => <Chip key={c} color={c}>{c}</Chip>)}</Row>
      <Row>{(["solid", "bordered", "light", "flat", "faded", "shadow", "dot"] as const).map((v) => <Chip key={v} variant={v} color="primary">{v}</Chip>)}<Chip onClose={() => {}} variant="flat">Vigente</Chip></Row>
    </div>
  ),
  spinner: () => <Row>{COLORS.map((c) => <Spinner key={c} color={c} />)}<Spinner color="primary" size="lg" label="Cargando" /></Row>,
  divider: () => (
    <div className="flex max-w-md flex-col gap-ds-3">
      <span className="type-body">Datos personales</span><Divider /><span className="type-body">Datos de contacto</span>
      <div className="flex h-ds-6 items-center gap-ds-3"><span>Blog</span><Divider orientation="vertical" /><span>Docs</span><Divider orientation="vertical" /><span>Código</span></div>
    </div>
  ),
  kbd: () => <Row><Kbd keys={["command"]}>K</Kbd><Kbd keys={["ctrl", "shift"]}>P</Kbd><Kbd keys={["enter"]} /><Kbd keys={["escape"]} /></Row>,
  alert: () => (
    <div className="flex flex-col gap-ds-3">
      {COLORS.map((c) => <Alert key={c} color={c} title={`Alerta ${c}`} description="Mensaje de ejemplo dentro del flujo de la página." />)}
    </div>
  ),
  toast: () => <Row>{COLORS.map((c) => <Button key={c} color={c} variant="flat" onPress={() => showToast({ title: "Cambios guardados", description: `Toast ${c} de ejemplo`, color: c })}>Mostrar {c}</Button>)}</Row>,
  tabs: () => (
    <div className="flex flex-col gap-ds-4">
      {(["solid", "underlined", "bordered", "light"] as const).map((v) => (
        <Tabs key={v} variant={v} color="primary" aria-label={`Tabs ${v}`}><Tab key="r" title="Resumen" /><Tab key="m" title="Movimientos" /><Tab key="d" title="Documentos" /></Tabs>
      ))}
    </div>
  ),
  accordion: () => (
    <Accordion variant="splitted" defaultExpandedKeys={["1"]}>
      <AccordionItem key="1" title="¿Cómo canjeo mis puntos?">Elige un beneficio y confirma el canje. Texto de ejemplo.</AccordionItem>
      <AccordionItem key="2" title="¿Cuándo vencen?">[por definir] · la regla de negocio viene del brief.</AccordionItem>
    </Accordion>
  ),
  card: () => (
    <div className="max-w-sm">
      <Card shadow="sm" radius="lg">
        <CardHeader><span className="type-h3">Tarjeta de producto</span></CardHeader>
        <Divider />
        <CardBody><p className="type-body-sm text-ds-text-secondary">Descripción breve del producto de ejemplo.</p></CardBody>
        <CardFooter><Button color="primary" size="sm">Ver detalle</Button></CardFooter>
      </Card>
    </div>
  ),
  carousel: () => <Carousel label="Carrusel de beneficios" />,
  "avatar-group": () => (
    <AvatarGroup max={3} total={7}>
      {["Ana Pérez", "Luis Mora", "Sofía Ruiz", "Pablo León"].map((n) => <Avatar key={n} name={n} />)}
    </AvatarGroup>
  ),
  "button-group": () => <ButtonGroup variant="bordered"><Button>Día</Button><Button>Semana</Button><Button>Mes</Button></ButtonGroup>,
  "checkbox-group": () => (
    <CheckboxGroup label="Intereses" orientation="horizontal" defaultValue={["viajes"]}>
      <Checkbox value="viajes">Viajes</Checkbox><Checkbox value="comida">Comida</Checkbox><Checkbox value="tecnologia">Tecnología</Checkbox>
    </CheckboxGroup>
  ),
  "input-otp": () => <InputOtp length={6} variant="bordered" description="Código de 6 dígitos enviado por correo (ejemplo)." />,
  calendar: () => <Calendar aria-label="Fecha de inicio" color="primary" />,
  progress: () => <div className="flex max-w-md flex-col gap-ds-3">{COLORS.map((c, i) => <Progress key={c} color={c} value={20 + i * 14} label={c} showValueLabel size="sm" />)}</div>,
  slider: () => <div className="max-w-md"><Slider label="Monto" color="primary" step={10} minValue={0} maxValue={500} defaultValue={[100, 300]} /></div>,
  tooltip: () => <Row>{COLORS.map((c) => <Tooltip key={c} content={`Tooltip ${c}`} color={c}><Button variant="flat" color={c}>{c}</Button></Tooltip>)}</Row>,
  code: () => <Row>{COLORS.map((c) => <Code key={c} color={c}>npm run build</Code>)}</Row>,
  user: () => <User name="Ana Pérez" description="Product Designer · ejemplo" avatarProps={{ name: "Ana Pérez", color: "primary" }} />,
  table: () => (
    <Table aria-label="Movimientos de ejemplo" selectionMode="multiple" color="primary">
      <TableHeader><TableColumn>FECHA</TableColumn><TableColumn>DETALLE</TableColumn><TableColumn>ESTADO</TableColumn></TableHeader>
      <TableBody>
        <TableRow key="1"><TableCell>28/11/2026</TableCell><TableCell>Canje de puntos</TableCell><TableCell><Chip size="sm" variant="flat" color="success">Aprobado</Chip></TableCell></TableRow>
        <TableRow key="2"><TableCell>25/11/2026</TableCell><TableCell>Acumulación</TableCell><TableCell><Chip size="sm" variant="flat" color="warning">En revisión</Chip></TableCell></TableRow>
      </TableBody>
    </Table>
  ),
};
