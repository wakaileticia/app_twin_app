# 🦘 Digital Twin Industrial – Monitoramento de Sensores Pneumáticos

## 🧠 Descrição do Projeto
Este projeto implementa um **Digital Twin** (Gêmeo Digital) de um sistema pneumático inspirado no robô **BionicKangaroo da Festo**, permitindo o **monitoramento em tempo real** de sensores industriais.

A aplicação é composta por um **backend em Spring Boot** com **persistência em MySQL** e autenticação **JWT**, além de um **frontend mobile em React Native (Expo)** que apresenta dashboards interativos e login seguro.

O sistema simula leituras de sensores como:
- Pressão dos cilindros (bar)
- Temperatura
- Volume de ar (L/min)
- Força aplicada (N)
- Status de válvulas (aberta/fechada)
- Detecção de falhas e degradações

---

## 🏗️ Arquitetura do Sistema

```
+-----------------------------+
|        React Native App     |
|  (Expo - Mobile Dashboard)  |
|-----------------------------|
|  Login → Recebe Token JWT   |
|  Dashboard → Exibe Sensores |
|  Settings → Configura URL   |
+-------------▲---------------+
              |
   Requisições HTTPS com JWT
              |
+-------------▼---------------+
|       Spring Boot API       |
|-----------------------------|
|  AuthController → /auth     |
|  ReadingsController → /api  |
|  JWT Security Filter        |
|  MySQL Persistência         |
+-------------▲---------------+
              |
        Docker Compose
              |
+-------------▼---------------+
|          MySQL DB           |
|  Tabelas de Leituras        |
|  Usuários e Sessões         |
+-----------------------------+
```

---

## 🚀 Tecnologias Utilizadas

### 🔹 **Frontend**
- React Native (Expo)
- Axios
- React Navigation
- Victory Native (gráficos)
- AsyncStorage

### 🔹 **Backend**
- Spring Boot 3.5.x
- Spring Security + JWT
- Spring Data JPA
- MySQL (via Docker Compose)
- Lombok

### 🔹 **Infraestrutura**
- Docker e Docker Compose
- Maven
- Postman (para testes de API)

---

## ⚙️ Configuração e Execução

### 🧱 **1. Clonar o repositório**
```bash
git clone https://github.com/seu-usuario/app_twin.git
cd app_twin
```

---

### 🖥️ **2. Configurar e subir o banco MySQL (Docker)**
Crie o arquivo `docker-compose.yml` na raiz do backend:

```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    container_name: twin_mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_DATABASE: sensors_db
      MYSQL_USER: twin
      MYSQL_PASSWORD: twin123
    ports:
      - "3306:3306"
    volumes:
      - ./data/mysql:/var/lib/mysql
```

Depois execute:
```bash
docker-compose up -d
```

---

### 🧩 **3. Configurar o backend**

#### 📄 `application.properties`
```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/sensors_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=twin
spring.datasource.password=twin123
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.MySQL8Dialect
```

#### ▶️ Rodar o backend
```bash
cd app_twin_back
mvn spring-boot:run
```

---

### 📱 **4. Rodar o frontend (Expo)**
```bash
cd app_twin_front
npm install
npx expo start
```

No app, use o login padrão:

| Usuário | Senha |
|----------|--------|
| `admin` | `1234` |

---

## 🔐 Endpoints Principais

| Método | Endpoint | Descrição | Protegido |
|--------|-----------|------------|------------|
| `POST` | `/api/auth/login` | Autentica e retorna JWT | ❌ Não |
| `GET` | `/api/readings` | Lista as leituras de sensores | ✅ Sim |
| `GET` | `/api/sensors/{id}` | Detalhes do sensor | ✅ Sim |

---

## 📊 Telas do Aplicativo

| Tela | Função |
|------|--------|
| **Login** | Autenticação e armazenamento do token JWT |
| **Home (Dashboard)** | Exibe múltiplos sensores em cards coloridos com status e valores atualizados |
| **Detalhes do Sensor** | Exibe dados individuais com histórico |
| **Configurações (Settings)** | Define URL da API e realiza logout |

---

## 📘 Feedback e Usabilidade
- Alertas de sucesso/erro para todas as requisições  
- Botão de atualização dos sensores (`↻`)  
- Logout com limpeza de token  
- Interface responsiva e colorida (verde, amarelo, vermelho conforme status)

---

## 🧠 Conceitos Aplicados
- Arquitetura cliente-servidor (REST)
- Segurança com JWT
- Persistência relacional com MySQL
- Atualização dinâmica (polling)
- Dockerização de ambiente
- Clean Code e padronização REST

---

## 👥 Integrantes do Grupo
| Nome | RM |
|------|----|
| Ana Julia Oliveira da Silva | 552578 |
| Cléo Victtor Leal | 552571 |
| Letícia Naomi Wakai | 99023 |
| Murilo Watanabe Lympius | 550454 |
| Renê Stachetti Damasceno | 98596 |
| Vitor Rodrigues da Silva Oliveira | 558849 |

---

## 🗓️ Cronograma das Entregas

| Sprint | Tema | Entregas |
|---------|------|-----------|
| **1** | Estrutura base do sistema | Entidades, APIs iniciais |
| **2** | Integração IoT / Mock de sensores | CRUD e dados simulados |
| **3** | Integração backend + frontend | Comunicação completa |
| **4** | Escalabilidade e segurança | JWT + MySQL + Dashboard final |

---

## 🔮 Próximos Passos
- Implementar gráficos em tempo real com WebSockets  
- Adicionar IA para manutenção preditiva  
- Integrar logs e alertas automáticos via e-mail  
- Migração para AWS (RDS + EC2)

---

## 🏁 Conclusão
O projeto demonstra uma aplicação **Digital Twin escalável, segura e interativa**, integrando **engenharia de software, IoT e analytics** em uma solução completa que simula o ambiente industrial de sensores pneumáticos.
