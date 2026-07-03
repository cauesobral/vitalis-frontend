# Vitalis — Frontend

Frontend em React + Vite + Axios para o backend Spring Boot `vitalis`.

## Stack

- React 18 + React Router 6
- Axios (cliente HTTP centralizado em `src/api/axiosClient.js`)
- CSS puro (sem framework) em `src/index.css`
- Vite como bundler/dev server

## Como rodar

```bash
npm install
npm run dev
```

A aplicação sobe em `http://localhost:5173` — porta exigida pelo `CorsConfig.java`
do backend, que libera CORS apenas para essa origem. Se mudar a porta, atualize
também o backend.

O backend precisa estar rodando em `http://localhost:8080` (porta padrão do
Spring Boot, já que `application.properties` não define `server.port`). Se a
URL for diferente, copie `.env.example` para `.env` e ajuste `VITE_API_URL`.

## Estrutura

```
src/
  api/              clientes HTTP (um arquivo por recurso do backend)
  components/       componentes reutilizáveis (badges, formulários, etc.)
  constants/        enums espelhando os enums Java do backend
  context/          AppointmentsContext (ver nota abaixo)
  pages/            uma pasta por recurso (patients, doctors, appointments, triages)
```

## Endpoints consumidos

| Recurso      | Endpoints                                                                 |
|--------------|----------------------------------------------------------------------------|
| Pacientes    | `POST /api/patients`, `GET /api/patients`, `GET /api/patients/{id}`        |
| Médicos      | `POST/GET/PUT/DELETE /api/doctors`, `GET /api/doctors/crm/{crm}`           |
| Agendamentos | `POST /api/appointments`, `PATCH /api/appointments/{id}/{arrive,triage,consult,discharge,cancel}` |
| Triagem      | `POST /api/triages/appointment/{id}`, `POST /api/triages/emergency`, `GET /api/triages`, `GET /api/triages/{id}`, `GET /api/triages/queue`, `PATCH /api/triages/{id}/{start,finish}`, `DELETE /api/triages/{id}` |

## Nota importante: agendamentos não têm listagem no backend

O `AppointmentController` atual só expõe `POST` (agendar) e os `PATCH` de
transição de status — não existe `GET /api/appointments` nem
`GET /api/appointments/{id}`. Por isso a tela de Agendamentos guarda em
memória (via `AppointmentsContext`) cada `AppointmentResponseDTO` recebido
nas respostas dessas chamadas, simulando uma listagem que só existe durante a
sessão do navegador.

Se quiser uma listagem real e persistida, o caminho mais simples é adicionar
ao `AppointmentController`:

```java
@GetMapping
public ResponseEntity<List<AppointmentResponseDTO>> findAll() { ... }

@GetMapping("/{id}")
public ResponseEntity<AppointmentResponseDTO> findById(@PathVariable Long id) { ... }
```

reaproveitando o `AppointmentRepository` já existente. Depois disso, basta
trocar a fonte de dados de `AppointmentList.jsx` para um `useEffect` chamando
`appointmentService.findAll()`, como já é feito nas telas de pacientes e
médicos.
