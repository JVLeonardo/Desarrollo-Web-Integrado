import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible) {
      <div class="eco-modal-backdrop" (click)="onCancel()">
        <div
          class="eco-modal-dialog p-4"
          style="max-width: 460px;"
          role="dialog"
          aria-modal="true"
          (click)="$event.stopPropagation()"
        >
          <div class="d-flex align-items-start gap-3 mb-3">
            <div class="confirm-icon flex-shrink-0">
              <i class="bi bi-exclamation-triangle-fill"></i>
            </div>
            <div class="flex-grow-1">
              <h5 class="font-display fw-bold mb-1">{{ title }}</h5>
              <p class="text-muted small mb-0">{{ message }}</p>
            </div>
            <button type="button" class="btn-close" aria-label="Cerrar" (click)="onCancel()"></button>
          </div>

          @if (detail) {
            <div class="detail-box p-2 px-3 mb-3 small">
              {{ detail }}
            </div>
          }

          <div class="d-flex align-items-center justify-content-end gap-2 pt-3 border-top">
            <button type="button" class="btn btn-eco-outline" [disabled]="loading" (click)="onCancel()">
              {{ cancelLabel }}
            </button>
            <button
              type="button"
              class="btn btn-danger-eco d-flex align-items-center gap-2"
              [disabled]="loading"
              (click)="onConfirm()"
            >
              @if (loading) {
                <span class="spinner-border spinner-border-sm"></span>
                <span>Procesando...</span>
              } @else {
                <i class="bi bi-trash3"></i>
                <span>{{ confirmLabel }}</span>
              }
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .confirm-icon {
      width: 38px;
      height: 38px;
      border-radius: 6px;
      background: color-mix(in srgb, var(--rt-danger) 14%, transparent);
      color: var(--rt-danger);
      border: 1px solid color-mix(in srgb, var(--rt-danger) 35%, transparent);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.05rem;
    }
    .detail-box {
      background: var(--rt-surface-2);
      border: 1px solid var(--rt-border);
      border-radius: 6px;
      color: var(--rt-muted);
    }
    .btn-danger-eco {
      background: var(--rt-danger);
      color: #fff;
      border: 1px solid var(--rt-danger);
      border-radius: 6px;
      font-weight: 600;
      font-size: 0.8125rem;
      padding: 0.45rem 0.9rem;
    }
    .btn-danger-eco:hover:not(:disabled) {
      filter: brightness(1.08);
    }
    .btn-danger-eco:disabled {
      opacity: 0.55;
    }
  `]
})
export class ConfirmModalComponent {
  @Input() visible = false;
  @Input() title = 'Confirmar acción';
  @Input() message = '¿Está seguro de continuar?';
  @Input() detail = '';
  @Input() confirmLabel = 'Confirmar';
  @Input() cancelLabel = 'Cancelar';
  @Input() loading = false;

  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    if (!this.loading) {
      this.cancelled.emit();
    }
  }
}
