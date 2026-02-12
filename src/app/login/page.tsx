"use client";

import { useState, FormEvent } from "react";
import { Title } from "app/components/ui/Title";
import { Input } from "app/components/ui/Input";
import { Button } from "app/components/ui/Button";
import styles from "./login.module.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    // TODO: integrar lógica real de autenticación.
    console.log("Login submit", { username, password });

    // Simulación rápida de fin de envío
    setTimeout(() => {
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <div className={styles.page}>
      <section className={styles.card}>
        <header>
          <Title className={styles.title}>Login</Title>
          <p className={styles.subtitle}>Ingresa tus credenciales para continuar</p>
        </header>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="username">
              Usuario
            </label>
            <Input
              id="username"
              name="username"
              type="text"
              placeholder="Tu usuario"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className={styles.input}
              autoComplete="username"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">
              Contraseña
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Tu contraseña"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={styles.input}
              autoComplete="current-password"
            />
          </div>

          <Button
            type="submit"
            className={styles.button}
            disabled={isSubmitting || !username || !password}
          >
            {isSubmitting ? "Ingresando..." : "Login"}
          </Button>

          <p className={styles.helper}>
            * Por ahora este formulario solo muestra los datos en consola.
          </p>
        </form>
      </section>
    </div>
  );
}

