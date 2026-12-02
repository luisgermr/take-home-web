import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TasksPage } from './tasks-page';

// Integration: page + components + store + real HttpClient against a mocked backend.
describe('TasksPage (integration)', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TasksPage],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  // Lets the store's awaited promises resolve before asserting on the DOM.
  const settle = () => new Promise((resolve) => setTimeout(resolve));

  it('renders tasks from the API and creates a new one', async () => {
    const fixture = TestBed.createComponent(TasksPage);
    fixture.detectChanges();

    http
      .expectOne((r) => r.url === '/api/v1/tasks' && r.method === 'GET')
      .flush({
        items: [
          {
            id: '1',
            title: 'Existing',
            description: null,
            status: 'pending',
            createdAt: '',
            updatedAt: '',
          },
        ],
        total: 1,
        limit: 50,
        offset: 0,
      });
    await settle();
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('Existing');
    expect(el.querySelector('h1')?.textContent).toContain('1 pending');

    const input = el.querySelector<HTMLInputElement>('#title')!;
    input.value = 'New one';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    el.querySelector('form')!.dispatchEvent(new Event('submit'));

    const post = http.expectOne((r) => r.method === 'POST');
    expect(post.request.body).toEqual({ title: 'New one' });
    post.flush({
      id: '2',
      title: 'New one',
      description: null,
      status: 'pending',
      createdAt: '',
      updatedAt: '',
    });
    await settle();
    await fixture.whenStable();
    expect(el.textContent).toContain('New one');
    expect(el.querySelector('h1')?.textContent).toContain('2 pending');
  });
});
