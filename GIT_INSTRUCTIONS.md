# Инструкция по пушу в GitHub

## Шаг 1: Создайте репозиторий на GitHub

1. Зайдите на https://github.com
2. Нажмите кнопку **"+"** в правом верхнем углу → **"New repository"**
3. Название: `Lab_04` (или любое другое)
4. Описание: `Lab 04: Event Handling & Reusable Components`
5. Выберите **Public** или **Private**
6. **НЕ** ставьте галочки на "Add a README file", "Add .gitignore", "Choose a license"
7. Нажмите **"Create repository"**

## Шаг 2: Выполните команды в терминале

Откройте терминал в папке `Lab_04` и выполните:

```bash
# 1. Добавить все файлы
git add .

# 2. Сделать первый коммит (согласно требованиям - conventional commits)
git commit -m "feat: add Lab 4.1 registration form with validation"

# 3. Добавить еще коммит для Lab 4.2
git add .
git commit -m "feat: add Lab 4.2 article management components"

# 4. Переименовать ветку в main (если нужно)
git branch -M main

# 5. Подключить удаленный репозиторий
# ЗАМЕНИТЕ username на ваш GitHub username
git remote add origin https://github.com/username/Lab_04.git

# 6. Запушить код
git push -u origin main
```

## Альтернатива: Если репозиторий уже создан на GitHub

GitHub покажет вам команды после создания репозитория. Обычно они выглядят так:

```bash
git remote add origin https://github.com/username/Lab_04.git
git branch -M main
git push -u origin main
```

## Требования к коммитам (из задания)

Согласно заданию, нужны **conventional commits**:
- `feat:` - для новых функций
- `fix:` - для исправлений
- `docs:` - для документации
- `refactor:` - для рефакторинга

Примеры:
- `feat: add registration form component`
- `feat: add article management components`
- `docs: add README files`
- `refactor: extract ArticleItem component`

## Если возникли проблемы

### Ошибка: "remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/username/Lab_04.git
```

### Ошибка: "failed to push some refs"
```bash
git pull origin main --rebase
git push -u origin main
```

### Если нужно обновить код
```bash
git add .
git commit -m "feat: update components"
git push
```

