# 🌱 PlantCare Pro - Advanced Plant Care Scheduler

A comprehensive full-stack application for managing and scheduling plant care activities with a modern, unique design.

## ✨ Features

### 🌿 Plant Management
- Add, edit, and delete plants with detailed information
- Track plant health status with visual indicators
- Categorize plants by type (Indoor, Outdoor, Succulent, Herb, etc.)
- Set custom watering schedules for each plant
- Add care instructions and notes

### 📅 Care Scheduling
- Create and manage care tasks (watering, fertilizing, pruning, etc.)
- Automatic scheduling based on plant requirements
- Task status tracking (Pending, Completed, Overdue)
- Visual calendar view of upcoming tasks

### 📊 Analytics & Insights
- Plant health overview dashboard
- Task completion statistics
- Care routine analytics
- Growth tracking capabilities

### 🎨 Modern UI/UX
- Unique plant-themed design with custom colors
- Responsive layout for all devices
- Smooth animations and transitions
- Intuitive navigation with plant emojis

### 🔐 User Management
- Secure authentication with JWT tokens
- Role-based access (Admin, Specialist, Premium, Standard)
- User-specific plant collections
- Profile management

## 🛠️ Technology Stack

### Backend
- **Java 17** with Spring Boot 3.2.0
- **Spring Security** for authentication
- **Spring Data JPA** for database operations
- **H2 Database** for development (easily configurable for production)
- **Maven** for dependency management

### Frontend
- **React 18** with modern hooks
- **Custom CSS** with unique plant care theme
- **Axios** for API communication
- **Context API** for state management
- **Responsive Design** with CSS Grid and Flexbox

## 🚀 Quick Start

### Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- Maven 3.6 or higher

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies and run:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. The backend will start on `http://localhost:8080`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will start on `http://localhost:3000`

## 🎯 Default Users

The application comes with pre-configured users for testing:

| Username | Password | Role | Email |
|----------|----------|------|-------|
| admin | password | ADMIN | admin@plantcare.com |
| specialist | password | SPECIALIST | specialist@plantcare.com |
| premium | password | PREMIUM | premium@plantcare.com |
| user | password | STANDARD | user@plantcare.com |

## 📱 Application Structure

### Backend Architecture
```
backend/
├── src/main/java/com/plantcare/
│   ├── config/          # Security and CORS configuration
│   ├── controller/      # REST API endpoints
│   ├── dto/            # Data Transfer Objects
│   ├── entity/         # JPA entities
│   ├── repository/     # Data access layer
│   ├── security/       # JWT and authentication
│   └── service/        # Business logic
└── src/main/resources/
    ├── application.yml  # Configuration
    └── data.sql        # Sample data
```

### Frontend Architecture
```
frontend/
├── src/
│   ├── components/     # React components
│   ├── context/       # Context providers
│   ├── services/      # API services
│   └── styles/        # Custom styling
└── public/            # Static assets
```

## 🎨 Design System

### Color Palette
- **Primary Green**: #2E7D32 (Deep Forest)
- **Accent Green**: #4CAF50 (Vibrant Green)
- **Secondary Coral**: #FF8A65 (Warm Orange)
- **Background**: Linear gradient from #E8F5E8 to #F1F8E9

### Typography
- **Primary Font**: Poppins (headings and UI)
- **Secondary Font**: Inter (body text)
- **Monospace**: JetBrains Mono (code/data)

### Components
- Modern card-based layout
- Smooth hover animations
- Plant-themed icons and emojis
- Responsive grid systems
- Custom form controls

## 🔧 Configuration

### Database Configuration
The application uses H2 in-memory database by default. To use a persistent database:

1. Update `application.yml`:
   ```yaml
   spring:
     datasource:
       url: jdbc:mysql://localhost:3306/plantcare
       username: your_username
       password: your_password
       driver-class-name: com.mysql.cj.jdbc.Driver
   ```

2. Add MySQL dependency to `pom.xml`:
   ```xml
   <dependency>
       <groupId>mysql</groupId>
       <artifactId>mysql-connector-java</artifactId>
   </dependency>
   ```

### CORS Configuration
Update allowed origins in `WebSecurityConfig.java` for production:
```java
@CrossOrigin(origins = "https://your-domain.com")
```

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signin` - User login
- `POST /api/auth/signup` - User registration

### Plants
- `GET /api/plants` - Get user's plants
- `POST /api/plants` - Create new plant
- `PUT /api/plants/{id}` - Update plant
- `DELETE /api/plants/{id}` - Delete plant

### Care Tasks
- `GET /api/tasks` - Get user's tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

## 🧪 Testing

### Backend Tests
```bash
cd backend
mvn test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 🚀 Deployment

### Backend Deployment
1. Build the JAR file:
   ```bash
   mvn clean package
   ```

2. Run the JAR:
   ```bash
   java -jar target/plant-care-scheduler-0.0.1-SNAPSHOT.jar
   ```

### Frontend Deployment
1. Build for production:
   ```bash
   npm run build
   ```

2. Serve the build folder using any static file server.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🌟 Features Roadmap

- [ ] Mobile app with React Native
- [ ] Plant disease detection with AI
- [ ] Weather integration for outdoor plants
- [ ] Social features and plant sharing
- [ ] Advanced analytics and reporting
- [ ] Integration with IoT sensors
- [ ] Plant marketplace
- [ ] Expert consultation booking

## 📞 Support

For support and questions:
- Create an issue in the repository
- Email: support@plantcarepro.com
- Documentation: [Wiki](https://github.com/your-repo/wiki)

---

Made with 💚 for plant lovers everywhere! 🌱