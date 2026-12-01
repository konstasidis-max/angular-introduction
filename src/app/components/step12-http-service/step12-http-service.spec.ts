import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Step12HttpService } from './step12-http-service';

describe('Step12HttpService', () => {
  let component: Step12HttpService;
  let fixture: ComponentFixture<Step12HttpService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Step12HttpService],
    }).compileComponents();

    fixture = TestBed.createComponent(Step12HttpService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
