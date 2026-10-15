import type { ComponentFixture } from '@angular/core/testing'
import { TestBed } from '@angular/core/testing'
import { Router, provideRouter } from '@angular/router'
import { provideLocationMocks } from '@angular/common/testing'
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'

import { FeedbackComponent } from './feedback.component'
import { HomeComponent } from '../home/home.component'

describe('FeedbackComponent', () => {
    let component: FeedbackComponent
    let fixture: ComponentFixture<FeedbackComponent>
    let router: Router
    let routerSpy: jasmine.Spy

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [FeedbackComponent, BrowserAnimationsModule],
            providers: [
                provideRouter([
                    {
                        path: 'home',
                        component: HomeComponent,
                    },
                ]),
                provideLocationMocks(),
            ],
        }).compileComponents()

        fixture = TestBed.createComponent(FeedbackComponent)
        component = fixture.componentInstance
        router = TestBed.inject(Router)
        routerSpy = spyOn(router, 'navigate')
        fixture.detectChanges()
    })

    // Первый тест: проверка создания компонента
    it('should create', () => {
        expect(component).toBeTruthy()
    })

    it('should accept text in the name field', () => {
        // Принудительно обновляем компонент, чтобы форма инициализировалась
        fixture.detectChanges()
        // 1. Arrange: находим поле name
        const nameControl = (component as any).fbForm.get('name')

        // 2. Act: вводим текст
        nameControl?.setValue('Matti')

        // 3. Assert: проверяем значение
        expect(nameControl?.value).toBe('Matti')
    })

    it('should mark name control as invalid if empty', () => {
        fixture.detectChanges()

        // 1. Arrange: находим поле name через fbForm
        const nameControl = (component as any).fbForm.get('name')

        // 2. Act: очищаем поле (делаем его пустым)
        nameControl?.setValue('')

        // 3. Assert: проверяем, что поле считается невалидным из-за валидатора required
        expect(nameControl?.valid).toBeFalse()
    })

    it('cancel-button navigates to home page', () => {
        // Вызываем метод cancel у компонента
        component.cancel()

        // Проверяем, что роутер перенаправил нас на путь 'home'
        expect(routerSpy).toHaveBeenCalledWith(['home'])
    })

    it('should mark phone field as invalid when input is less than 10 characters', () => {
        fixture.detectChanges()

        // Находим поле телефона
        const ctrl = (component as any).fbForm.get('phone')

        // Вводим слишком короткое значение (менее 10 символов)
        ctrl?.setValue('12345')

        // Проверяем, что появилась ошибка minlength
        expect(ctrl?.hasError('minlength')).toBeTrue()
    })

    it('should mark email control as invalid if format is incorrect', () => {
        fixture.detectChanges()

        // 1. Arrange: находим поле email
        const emailControl = (component as any).fbForm.get('email')

        // 2. Act: вводим невалидный email без собачки
        emailControl?.setValue('invalidemail')

        // 3. Assert: проверяем, что появилась ошибка email
        expect(emailControl?.hasError('email')).toBeTrue()
    })
})
