<template>
  <div>
    <div class="div_log1" @click="goOption">
      <span class="span_log1">{{ dispAngle }}</span>
    </div>
    <div class="div_log2" @click="goOption">
      <span :class="italicFlag ? 'span_log2_italic' : 'span_log2'">{{ formattedDispStr }}</span>
    </div>
    <div class="div_log1" @click="goOption">
      <span class="span_log1">M = {{ dispMemory }}</span>
    </div>
    <div class="div_row">
      <div class="button1 div_color_blue" @click="onButtonMAdd">
        <span class="span_font_25 span_color_black">M+</span>
      </div>
      <div class="button1 div_color_blue" @click="onButtonMSub">
        <span class="span_font_25 span_color_black">M-</span>
      </div>
      <div class="button1 div_color_blue" @click="onButtonMRC">
        <span :class="'span_font_25 span_color_' + (memoryRecalled ? 'red' : 'black')">{{ mrcButtonText }}</span>
      </div>
      <div class="button1 div_color_red" @click="onButtonNumber">
        <span class="span_font_25 span_color_white">NUM</span>
      </div>
    </div>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex'
import {
  separatorTypeDash,
  separatorTypeComma
} from '../store/calc'

export default {
  name: 'FunctionA',
  props: {
    calcFunctionService: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      dispStr: '0',
      dispAngle: 'RAD',
      dispMemory: '0',
      mrcButtonText: 'MR',
      myMemoryRecalled: this.$store.getters['calc/memoryRecalled']
    }
  },
  computed: {
    // ...mapGetters('calc', ['memoryRecalled', 'italicFlag']),
    memoryRecalled () {
      return this.$store.getters['calc/memoryRecalled']
    },
    italicFlag () {
      return this.$store.getters['calc/italicFlag']
    },
    formattedDispStr () {
      let str = this.dispStr
      if (this.$store.getters['calc/separatorType'] === separatorTypeDash) {
        str = this.calcFunctionService.sepString(str, '\'')
      } else if (this.$store.getters['calc/separatorType'] === separatorTypeComma) {
        str = this.calcFunctionService.sepString(str, ',')
      }
      return str
    }
  },
  methods: {
    goOption () {
      this.$router.push('/option/function')
    },
    setDispStr (dispStr) {
      this.dispStr = dispStr
    },
    setDispAngle (dispAngle) {
      this.dispAngle = dispAngle
    },
    setDispMemory (dispMemory) {
      this.dispMemory = dispMemory
    },
    setMrcButtonText (mrcButtonText) {
      this.mrcButtonText = mrcButtonText
    },
    setMemoryRecalled (memoryRecalled) {
      this.myMemoryRecalled = memoryRecalled
    },
    onButtonFunction (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonMAdd () {
      this.onButtonFunction(() => {
        this.calcFunctionService.addMemory()
      })
    },
    onButtonMSub () {
      this.onButtonFunction(() => {
        this.calcFunctionService.subMemory()
      })
    },
    onButtonMRC () {
      this.onButtonFunction(() => {
        if (this.$store.getters['calc/memoryRecalled']) {
          this.calcFunctionService.clearMemory()
        } else {
          this.calcFunctionService.recallMemory()
        }
      })
    },
    onButtonNumber () {
      this.onButtonFunction(() => {
        this.calcFunctionService.setOp()
        this.$router.push('/number')
      })
    }
  },
  mounted () {
    console.log('FunctionA mounted')
  },
  beforeDestroy () {
    console.log('FunctionA beforeDestroy')
  }
}
</script>
