// Página de ejemplo hecha solo con componentes y tokens del DS.
// Los datos son de ejemplo (Regla 7): no son personas ni montos reales.
import { useState } from "react";
import {
  Alert, Avatar, Badge, Button, Card, CardBody, CardFooter, CardHeader, Carousel, Checkbox, Chip, Divider,
  Input, Kbd, Link, Progress, Radio, RadioGroup, Select, SelectItem, showToast, Switch, Tab, Table, TableBody,
  TableCell, TableColumn, TableHeader, TableRow, Tabs, ToastProvider, Tooltip, User,
} from "@ds/components";

const movimientos = [
  { id: "1", fecha: "28/11/2026", detalle: "Canje de puntos", estado: "Aprobado", color: "success" as const },
  { id: "2", fecha: "25/11/2026", detalle: "Acumulación en comercio aliado", estado: "En revisión", color: "warning" as const },
  { id: "3", fecha: "20/11/2026", detalle: "Ajuste manual", estado: "Rechazado", color: "danger" as const },
];

export function App() {
  const [dark, setDark] = useState(false);

  return (
    <div className={dark ? "dark" : "light"}>
      <ToastProvider />
      <main className="min-h-screen bg-ds-surface-background px-ds-4 py-ds-8 text-ds-text-primary sm:px-ds-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-ds-6">
          <header className="flex flex-wrap items-center justify-between gap-ds-4">
            <div className="flex flex-col gap-ds-1">
              <span className="type-caption text-ds-text-muted">DS Agéntico · demo</span>
              <h1 className="type-h1">Datos de la cuenta</h1>
              <p className="type-body text-ds-text-secondary">Ejemplo compuesto solo con piezas del catálogo.</p>
            </div>
            <div className="flex items-center gap-ds-4">
              <Switch isSelected={dark} onValueChange={setDark} size="sm">Modo oscuro</Switch>
              <Badge content="3" color="danger">
                <Avatar name="Ana Pérez" color="primary" size="md" />
              </Badge>
            </div>
          </header>

          <Alert color="warning" title="Saldo de puntos por vencer" description="1.200 puntos vencen el 31/12/2026. Ejemplo de dato." />

          <Tabs aria-label="Secciones de la cuenta" color="primary" variant="underlined">
            <Tab key="perfil" title="Perfil">
              <Card shadow="sm" radius="lg">
                <CardHeader>
                  <User name="Ana Pérez" description="ana.perez@ejemplo.com" avatarProps={{ name: "Ana Pérez", color: "primary" }} />
                </CardHeader>
                <Divider />
                <CardBody>
                  <div className="grid gap-ds-4 sm:grid-cols-2">
                    <Input label="Correo electrónico" type="email" variant="bordered" defaultValue="ana.perez@ejemplo.com" description="Lo usamos para enviarte avisos." />
                    <Input label="Teléfono" type="tel" variant="bordered" placeholder="099 123 4567" />
                    <Select label="Ciudad" variant="bordered" defaultSelectedKeys={["quito"]}>
                      <SelectItem key="quito">Quito</SelectItem>
                      <SelectItem key="guayaquil">Guayaquil</SelectItem>
                      <SelectItem key="cuenca">Cuenca</SelectItem>
                    </Select>
                    <RadioGroup label="Canal preferido" orientation="horizontal" color="primary" defaultValue="correo">
                      <Radio value="correo">Correo</Radio>
                      <Radio value="sms">SMS</Radio>
                    </RadioGroup>
                  </div>
                  <div className="mt-ds-4 flex flex-col gap-ds-2">
                    <Checkbox color="primary" defaultSelected>Recibir novedades de comercios aliados</Checkbox>
                    <Checkbox color="primary">
                      Acepto los <Link href="#terminos" size="sm">términos y condiciones</Link>
                    </Checkbox>
                  </div>
                </CardBody>
                <Divider />
                <CardFooter>
                  <div className="flex w-full flex-wrap items-center justify-end gap-ds-3">
                    <span className="type-caption text-ds-text-muted">
                      Atajo <Kbd keys={["command"]}>S</Kbd>
                    </span>
                    <Button variant="light" color="default">Cancelar</Button>
                    <Button color="primary" onPress={() => showToast({ title: "Cambios guardados", color: "success" })}>
                      Guardar cambios
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            </Tab>

            <Tab key="movimientos" title="Movimientos">
              <Card shadow="sm" radius="lg">
                <CardBody>
                  <div className="flex flex-col gap-ds-4">
                    <Progress label="Meta del mes" value={60} showValueLabel color="primary" />
                    <Table aria-label="Movimientos de ejemplo" shadow="none">
                      <TableHeader>
                        <TableColumn>FECHA</TableColumn>
                        <TableColumn>DETALLE</TableColumn>
                        <TableColumn>ESTADO</TableColumn>
                      </TableHeader>
                      <TableBody items={movimientos}>
                        {(m) => (
                          <TableRow key={m.id}>
                            <TableCell>{m.fecha}</TableCell>
                            <TableCell>{m.detalle}</TableCell>
                            <TableCell>
                              <Chip size="sm" variant="flat" color={m.color}>{m.estado}</Chip>
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardBody>
              </Card>
            </Tab>

            <Tab key="beneficios" title="Beneficios">
              <div className="flex flex-col gap-ds-4">
                <Carousel label="Carrusel de beneficios" />
                <Tooltip content="El carrusel aún no existe en código: por eso aparece como PENDIENTE." color="default">
                  <Button variant="bordered" size="sm">¿Por qué PENDIENTE?</Button>
                </Tooltip>
              </div>
            </Tab>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
