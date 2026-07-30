import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  // ⚠️ ملاحظة: دي آراء تجريبية (Placeholder) لأغراض التصميم فقط
  // استبدليها بآراء حقيقية من عملائك بمجرد ما تستقبلي أول عملاء
  const testimonials = [
    {
      name: 'أم منى',
      role: 'ولية أمر',
      topic: 'ثقة الطفل',
      content: 'بنتي كانت خجولة جدًا ومش بتحب تشترك في أي نشاط. بعد كام حصة مع كوتش سارة، بقت واثقة في نفسها وبتقولي بفخر إنها بتقدر تعمل حاجات جديدة.',
      rating: 5,
      avatar: '👩',
    },
    {
      name: 'مروة النشار',
      role: 'ولية أمر',
      topic: 'المرونة',
      content: 'لاحظت فرق كبير في مرونة ابنتي في خلال شهرين تقريبًا. الحركات اللي كانت صعبة عليها في الأول بقت بتعملها بسهولة، وده شجعها إنها تكمل.',
      rating: 5,
      avatar: '🧕',
    },
    {
      name: 'هبة محمد',
      role: 'ولية أمر',
      topic: 'حب الطفل للحصص',
      content: 'ابني بيسألني كل يوم "امتى الحصة؟" 😅 بيحب الجو والأسلوب جدًا. ده أول مرة ألاقيه بيتحمس لنشاط رياضي بالشكل ده.',
      rating: 5,
      avatar: '👩',
    },
    {
      name: 'أحمد السيد',
      role: 'ولي أمر',
      topic: 'أسلوب الكابتن',
      content: 'الكابتن سارة عندها أسلوب هادي ومنظم مع الأطفال. بتشرح كويس وبتصبر عليهم. بنتي بترتاح معاها جدًا وده اللي خلاني مطمّن.',
      rating: 5,
      avatar: '👨',
    },
    {
      name: 'ندى',
      role: 'ولية أمر',
      topic: 'الانضباط',
      content: 'أكتر حاجة عجبتني إن ابنتي بقت أكتر انضباط في مواعيدها وواجباتها المدرسية كمان. الحصص علمتها تلتزم وتاخد كلامها بجدية.',
      rating: 5,
      avatar: '👩',
    },
    {
      name: 'محمود',
      role: 'ولي أمر',
      topic: 'المتابعة مع ولي الأمر',
      content: 'اللي فرق معايا فعلًا هو التواصل المستمر. بتبعتلي كل فترة تقييم لمستوى ابني وايه اللي محتاج نركز عليه. حسّيت بالاهتمام الحقيقي.',
      rating: 5,
      avatar: '👨',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
  };

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-onyx-900" style={{ direction: 'rtl' }}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-3">
            آراء <span className="text-gold-gradient">أولياء الأمور</span>
          </h2>
          <p className="text-onyx-100/70">تجارب أمهات وآباء مع أطفالهم في الأكاديمية</p>
          <div className="divider-gold w-20 mx-auto mt-4" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -6 }}
              className="glass rounded-2xl p-6 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold-500 text-gold-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-onyx-100/85 mb-5 leading-relaxed text-sm flex-1">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gold-500/10">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-gold-500/30 to-gold-600/30 border border-gold-500/40 flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-bold text-white text-sm">{testimonial.name}</div>
                  <div className="text-xs text-onyx-100/50">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
