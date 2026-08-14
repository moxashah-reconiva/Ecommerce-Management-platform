import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/catalog/product.service';
import { ReviewService } from '../../../core/catalog/review.service';
import { ProductRecord, ReviewRecord } from '../../../core/models/admin.models';
import { rupee } from '../../../core/utils/format';
import { LoaderComponent } from '../../../shared/components/loader/loader.component';
import { StarRatingComponent } from '../../../shared/components/star-rating/star-rating.component';
import { StatusBadgeComponent } from '../../../shared/components/status-badge/status-badge.component';
import { ThumbComponent } from '../../../shared/components/thumb/thumb.component';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [RouterLink, LoaderComponent, StatusBadgeComponent, StarRatingComponent, ThumbComponent],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent {
  private readonly productsApi = inject(ProductService);
  private readonly reviewsApi = inject(ReviewService);
  private readonly id = Number(inject(ActivatedRoute).snapshot.paramMap.get('id'));

  readonly loading = signal(false);
  readonly item = signal<ProductRecord | null>(null);
  readonly reviews = signal<ReviewRecord[]>([]);
  readonly rupee = rupee;

  constructor() {
    void Promise.all([this.productsApi.get(this.id), this.reviewsApi.list()]).then(([value, reviews]) => {
      this.item.set(value ?? null);
      this.reviews.set(reviews.filter((review) => review.product === value?.name));
      this.loading.set(false);
    });
  }
}
