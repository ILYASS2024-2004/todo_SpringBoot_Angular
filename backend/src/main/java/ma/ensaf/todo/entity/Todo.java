package ma.ensaf.todo.entity;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "todos")
public class Todo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Le titre est obligatoire")
    private String title;

    private boolean completed = false;

    // Ajout du champ importance
    // EnumType.STRING stocke le texte ("IMPORTANTE") dans la base au lieu d'un chiffre (0, 1)
    @Enumerated(EnumType.STRING)
    private Importance importance;

    // Constructeur par défaut
    public Todo() {
        super();
        // On peut définir une valeur par défaut si tu veux
        this.importance = Importance.AUTRE; 
    }

    // Constructeur avec paramètres (mis à jour)
    public Todo(Long id, String title, boolean completed, Importance importance) {
        super();
        this.id = id;
        this.title = title;
        this.completed = completed;
        this.importance = importance;
    }

    // Getters et Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public boolean isCompleted() {
        return completed;
    }

    public void setCompleted(boolean completed) {
        this.completed = completed;
    }

    public Importance getImportance() {
        return importance;
    }

    public void setImportance(Importance importance) {
        this.importance = importance;
    }
}